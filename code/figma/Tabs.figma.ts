// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=47-565
// source=code/react/Tabs.tsx
// component=Tabs
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const variant = instance.getEnum('Style', { 'Underline': 'underline', 'Pill': 'pill' })
export default {
  example: figma.code`<Tabs label="Bookings" variant="${variant}" value="today" onChange={() => {}} tabs={[{ id: "today", label: "Today" }, { id: "week", label: "This week" }]} />`,
  imports: ['import { Tabs } from "@one-ds/react"'], id: 'tabs', metadata: { nestable: true },
}
