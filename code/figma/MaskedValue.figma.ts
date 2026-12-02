// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=256-488
// source=code/react/MaskedValue.tsx
// component=MaskedValue
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const label = esc(instance.getString('Label'))
const size = instance.getEnum('Size', { 'Medium': 'medium', 'Large': 'large' })
const copy = instance.getBoolean('Show copy')
export default {
  example: figma.code`<MaskedValue label="${label}" value={accountNumber} size="${size}"${copy ? '' : ' copy={false}'} />`,
  imports: ['import { MaskedValue } from "@one-ds/react"'], id: 'maskedvalue', metadata: { nestable: true },
}
