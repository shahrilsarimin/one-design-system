// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=58-411
// source=code/react/Drawer.tsx
// component=Drawer
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const size = instance.getEnum('Size', { 'Large': 'large', 'Medium': 'medium' })
const title = esc(instance.getString('Title'))
export default {
  example: figma.code`<Drawer open={open} title="${title}" size="${size}" onClose={close}>{/* details */}</Drawer>`,
  imports: ['import { Drawer } from "@one-ds/react"'], id: 'drawer', metadata: { nestable: false },
}
