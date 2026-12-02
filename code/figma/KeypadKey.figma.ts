// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=115-840
// source=code/react/KeypadKey.tsx
// component=KeypadKey
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }


export default {
  example: figma.code`<KeypadKey value="1" onClick={() => append("1")} />`,
  imports: ['import { KeypadKey } from "@one-ds/react"'], id: 'keypadkey', metadata: { nestable: true },
}
