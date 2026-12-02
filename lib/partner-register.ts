import { z } from 'zod'
import { partnerProgramConfig } from '../config/partner-program'

export const registerMonth = z.string().regex(/^[1-9]\d{3}-(0[1-9]|1[0-2])$/)
export const registerDate = z.iso.date()
export const domainName = z.string().trim().toLowerCase().max(253)
  .regex(/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/)

export function todayInAmsterdam(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now)
}

export function periodForMonth(start: string, month: string) {
  const [year, monthNumber] = month.split('-').map(Number)
  const lastDay = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate()
  return month + '-' + String(Math.min(Number(start.slice(-2)), lastDay)).padStart(2, '0')
}

export function inTerm(period: string, start: string, end: string | null) {
  return period >= start && (!end || period <= end)
}

export function reviewDateForPayment(paidOn: string) {
  const date = new Date(paidOn + 'T00:00:00Z')
  date.setUTCDate(date.getUTCDate() + partnerProgramConfig.waitingPeriodDays)
  return date.toISOString().slice(0, 10)
}
