// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=46-316
// source=code/react/DatePicker.tsx
// component=DatePicker
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<DatePicker label="${label}"${disabled ? ' disabled' : ''} />`,
  imports: ['import { DatePicker } from "@one-ds/react"'], id: 'datepicker', metadata: { nestable: true },
}
