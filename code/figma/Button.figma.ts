// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=42-386
// source=code/react/Button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance
// Text values go into JSX attributes: escape double quotes (JSX decodes the entity).
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
// Text values used as JSX children: plain text stays as is; text with { } < > or & becomes a JS string expression.
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }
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

const label = child(instance.getString('Label'))
const variant = instance.getEnum('Style', { 'Primary': 'primary', 'Secondary': 'secondary', 'Ghost': 'ghost', 'Danger': 'danger' })
const size = instance.getEnum('Size', { 'Large': 'lg', 'Medium': 'md', 'Small': 'sm', 'Extra small': 'xs' })
const state = instance.getEnum('State', { 'Default': 'default', 'Hover': 'default', 'Pressed': 'default', 'Focus': 'default', 'Disabled': 'disabled', 'Loading': 'loading' })
const start = instance.getBoolean('Show icon start') ? instance.getInstanceSwap('Icon start') : null
const end = instance.getBoolean('Show icon end') ? instance.getInstanceSwap('Icon end') : null
const startCode = toIcon(start)
const endCode = toIcon(end)

export default {
  example: figma.code`<Button variant="${variant}" size="${size}"${state === 'disabled' ? ' disabled' : ''}${state === 'loading' ? ' loading' : ''}${startCode ? figma.code` iconStart={${startCode}}` : ''}${endCode ? figma.code` iconEnd={${endCode}}` : ''}>
  ${label}
</Button>`,
  imports: ['import { Button } from "@one-ds/react"', ...(lucide.length ? [`import { ${lucide.join(', ')} } from "lucide-react"`] : [])],
  id: 'button',
  metadata: { nestable: true },
}
