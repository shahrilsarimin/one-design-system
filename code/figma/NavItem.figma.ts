// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=70-3023
// source=code/react/NavItem.tsx
// component=NavItem
import figma from 'figma'
const instance = figma.selectedInstance
// Text values go into JSX attributes: escape double quotes (JSX decodes the entity).
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
// Lucide icons have no Code Connect of their own: map the swapped icon's name (icon/calendar-check) to its lucide-react export
// and collect the names so the snippet's imports include them.
const lucide: string[] = []
const toIcon = (h: ReturnType<typeof instance.getInstanceSwap> | null) => {
  if (!h || h.type !== 'INSTANCE') return undefined
  if (h.hasCodeConnect()) return h.executeTemplate().example
  const m = /icon\/([a-z0-9-]+)/.exec((h as unknown as { name?: string }).name || '')
  if (!m) return undefined
  const pascal = m[1].split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('')
  if (!lucide.includes(pascal)) lucide.push(pascal)
  return figma.code`<${pascal} aria-hidden strokeWidth={1.5} />`
}

const label = esc(instance.getString('Label'))
const active = instance.getEnum('State', { 'Default': false, 'Hover': false, 'Active': true, 'Disabled': false })
const disabled = instance.getEnum('State', { 'Default': false, 'Hover': false, 'Active': false, 'Disabled': true })
const count = instance.getBoolean('Show count') ? esc(instance.getString('Count')) : ''
const icon = instance.getInstanceSwap('Icon')
// NavItem requires an icon: fall back to Lucide Circle when the swap is not a mapped icon.
const iconCode = toIcon(icon) ?? (lucide.includes('Circle') ? null : (lucide.push('Circle'), figma.code`<Circle aria-hidden strokeWidth={1.5} />`))

export default {
  example: figma.code`<NavItem label="${label}" icon={${iconCode}}${count ? figma.code` count="${count}"` : ''}${active ? ' active' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { NavItem } from "@one-ds/react"', ...(lucide.length ? [`import { ${lucide.join(', ')} } from "lucide-react"`] : [])],
  id: 'nav-item',
  metadata: { nestable: true },
}
