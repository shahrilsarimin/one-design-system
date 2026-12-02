// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=569-957
// source=code/react/Keypad.tsx
// component=Keypad
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const type = instance.getEnum('Type', { 'Numeric': 'numeric', 'Decimal': 'decimal' })
export default {
  example: figma.code`<Keypad type="${type}" onKey={append} onDelete={backspace} />`,
  imports: ['import { Keypad } from "@one-ds/react"'], id: 'keypad', metadata: { nestable: false },
}
