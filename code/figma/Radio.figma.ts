// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-255
// source=code/react/Radio.tsx
// component=RadioGroup
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<RadioGroup label="Choose one" options={[{ value: "a", label: "${label}" }]} value="a" onChange={() => {}} />`,
  imports: ['import { RadioGroup } from "@one-ds/react"'], id: 'radio', metadata: { nestable: true },
}
