// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=43-232
// source=code/react/SplitButton.tsx
// component=SplitButton
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const variant = instance.getEnum('Style', { 'Primary': 'primary', 'Secondary': 'secondary' })
const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<SplitButton label="${label}" variant="${variant}" onClick={save} options={[{ label: "Save as draft", onSelect: saveDraft }]}${disabled ? ' disabled' : ''} />`,
  imports: ['import { SplitButton } from "@one-ds/react"'], id: 'splitbutton', metadata: { nestable: true },
}
