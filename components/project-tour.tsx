'use client'

import { useState, type ReactNode } from 'react'
import { MonitorSmartphone, Smartphone } from 'lucide-react'
import { trackMarketingEvent } from '@/lib/analytics'

export function ProjectTour({ children, name, slug }: { children: ReactNode; name: string; slug: string }) {
  const [mobile, setMobile] = useState(false)
  return (
    <div className="work-tour" data-mobile={mobile}>
      <div id={slug + '-screens'}>{children}</div>
      <button type="button" aria-controls={slug + '-screens'} aria-pressed={mobile}
        aria-label={'Mobiele versie uitlichten van ' + name}
        onClick={event => {
          const stage = event.currentTarget.parentElement
          requestAnimationFrame(() => stage?.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
          setMobile(!mobile)
          trackMarketingEvent('case_view', { location: 'werk', project: slug, section: mobile ? 'desktop' : 'mobile' })
        }}>
        {mobile ? <MonitorSmartphone size={18} /> : <Smartphone size={18} />}
        {mobile ? 'Terug naar het overzicht' : 'Bekijk de mobiele versie'}
      </button>
    </div>
  )
}
