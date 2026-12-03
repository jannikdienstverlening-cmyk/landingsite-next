import type { Metadata } from 'next'
import { calmSans, calmSerif } from '../fonts'
import './intake.css'
export const metadata:Metadata={title:'Intake',robots:{index:false,follow:false}}
export default function IntakeLayout({ children }: { children: React.ReactNode }) {
  return <div className={`intake-shell ${calmSans.variable} ${calmSerif.variable}`}>{children}</div>
}
