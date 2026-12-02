// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=43-267
// source=code/react/FloatingActionButton.tsx
// component=FloatingActionButton
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const extended = instance.getEnum('Type', { 'Extended': true }) === true
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<FloatingActionButton icon={<Plus />} label="${label || 'New booking'}"${extended ? ' extended' : ''} onClick={create} />`,
  imports: ['import { FloatingActionButton } from "@one-ds/react"'], id: 'floatingactionbutton', metadata: { nestable: true },
}
