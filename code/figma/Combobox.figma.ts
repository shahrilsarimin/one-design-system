// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=44-430
// source=code/react/Combobox.tsx
// component=Combobox
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<Combobox label="${label}" options={options} value={value} onChange={setValue}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Combobox } from "@one-ds/react"'], id: 'combobox', metadata: { nestable: true },
}
