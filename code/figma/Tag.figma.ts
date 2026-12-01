// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=54-253
// source=code/react/Tag.tsx
// component=Tag
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const size = instance.getEnum('Size', { 'Medium': 'md', 'Small': 'sm' })
const label = esc(instance.getString('Label'))
const removable = instance.getBoolean('Show remove')
export default {
  example: figma.code`<Tag label="${label}" size="${size}"${removable ? ' onRemove={() => {}}' : ''} />`,
  imports: ['import { Tag } from "@one-ds/react"'], id: 'tag', metadata: { nestable: true },
}
