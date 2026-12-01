// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=54-220
// source=code/react/StatusPill.tsx
// component=StatusPill
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const status = instance.getEnum('Status', { 'Confirmed': 'confirmed', 'Pending': 'pending', 'Checked in': 'checked-in', 'Cancelled': 'cancelled', 'No-show': 'no-show' })
const dot = instance.getBoolean('Show dot')
export default {
  example: figma.code`<StatusPill status="${status}"${dot ? '' : ' showDot={false}'} />`,
  imports: ['import { StatusPill } from "@one-ds/react"'], id: 'status-pill', metadata: { nestable: true },
}
