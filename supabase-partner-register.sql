-- Privéregister voor rechtstreeks aangebrachte abonnementen buiten de partnerlink.
begin;

create table if not exists partner_register (
  id uuid primary key default gen_random_uuid(),
  partner_name text not null check (length(trim(partner_name)) between 1 and 120),
  domain text not null unique check (domain = lower(domain)),
  starts_on date not null,
  ends_on date check (ends_on >= starts_on)
);

create table if not exists partner_register_receipts (
  referral_id uuid not null references partner_register(id),
  period_start date not null,
  invoice_reference text not null unique check (length(trim(invoice_reference)) between 1 and 120),
  paid_on date not null,
  amount_cents integer not null check (amount_cents > 0),
  primary key (referral_id, period_start)
);

-- Serialize a receipt and an end-date change for the same subscription.
create or replace function validate_partner_register_period() returns trigger
language plpgsql set search_path = public, pg_temp as $$
declare
  contract partner_register;
  month_start date;
  due_on date;
begin
  if tg_table_name = 'partner_register_receipts' then
    select * into strict contract from partner_register where id = new.referral_id for update;
    month_start := date_trunc('month', new.period_start)::date;
    due_on := least(month_start + (extract(day from contract.starts_on)::int - 1),
                    (month_start + interval '1 month - 1 day')::date);
    if new.period_start <> due_on or due_on < contract.starts_on
       or due_on > coalesce(contract.ends_on, 'infinity'::date)
       or greatest(due_on, new.paid_on) > (now() at time zone 'Europe/Amsterdam')::date then
      raise exception 'Ongeldige beheermaand of betaaldatum.' using errcode = '23514';
    end if;
  elsif exists (select 1 from partner_register_receipts
                where referral_id = new.id and period_start > new.ends_on) then
    raise exception 'Controleer eerst de latere factuurbevestigingen.' using errcode = '23514';
  end if;
  return new;
end $$;

drop trigger if exists check_partner_receipt on partner_register_receipts;
create trigger check_partner_receipt before insert or update on partner_register_receipts
for each row execute function validate_partner_register_period();
drop trigger if exists check_partner_end on partner_register;
create trigger check_partner_end before update of ends_on on partner_register
for each row execute function validate_partner_register_period();

alter table partner_register enable row level security;
alter table partner_register_receipts enable row level security;
revoke all on partner_register, partner_register_receipts from public, anon, authenticated;
grant select,insert,update on partner_register to service_role;
grant select,insert,delete on partner_register_receipts to service_role;

create or replace view partner_register_stripe with (security_invoker = true) as
select c.id, concat_ws(' ', p.first_name, p.last_name) as partner_name,
       coalesce(nullif(o.business_name, ''), o.id::text) as customer,
       c.level, c.amount_cents, c.status, c.available_at,
       (coalesce(c.invoice_period_start, c.paid_at) at time zone 'Europe/Amsterdam')::date as period_start
from partner_commissions c
join partners p on p.id = c.partner_id
join orders o on o.id = c.order_id;
revoke all on partner_register_stripe from public, anon, authenticated;
grant select on partner_register_stripe to service_role;

commit;
