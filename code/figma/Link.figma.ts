// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=43-306
// source=code/react/Link.tsx
// component=Link
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const variant = instance.getEnum('Style', { 'Inline': 'inline', 'Standalone': 'standalone' })
const label = child(instance.getString('Label'))
export default {
  example: figma.code`<Link variant="${variant}" href="/">${label}</Link>`,
  imports: ['import { Link } from "@one-ds/react"'], id: 'link', metadata: { nestable: true },
}
