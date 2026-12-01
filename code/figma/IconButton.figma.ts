// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=42-483
// source=code/react/IconButton.tsx
// component=IconButton
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const variant = instance.getEnum('Style', { 'Primary': 'primary', 'Secondary': 'secondary', 'Ghost': 'ghost', 'Stone': 'stone' })
const size = instance.getEnum('Size', { 'Large': 'lg', 'Medium': 'md', 'Small': 'sm' })
const disabled = instance.getEnum('State', { 'Default': false, 'Disabled': true })
export default {
  example: figma.code`<IconButton label="More actions" variant="${variant}" size="${size}"${disabled ? ' disabled' : ''} icon={<MoreHorizontal aria-hidden strokeWidth={1.5} />} />`,
  imports: ['import { IconButton } from "@one-ds/react"', 'import { MoreHorizontal } from "lucide-react"'],
  id: 'icon-button', metadata: { nestable: true },
}
