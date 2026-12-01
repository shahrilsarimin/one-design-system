// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=54-297
// source=code/react/Avatar.tsx
// component=Avatar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const size = instance.getEnum('Size', { 'Large': 'lg', 'Medium': 'md', 'Small': 'sm' })
const initials = esc(instance.getString('Initials'))
const status = instance.getEnum('Type', { 'Initials': '', 'Icon': '', 'Initials with status': ' status="online"' })
export default {
  example: figma.code`<Avatar name="Nurul Huda" initials="${initials}" size="${size}"${status} />`,
  imports: ['import { Avatar } from "@one-ds/react"'], id: 'avatar', metadata: { nestable: true },
}
