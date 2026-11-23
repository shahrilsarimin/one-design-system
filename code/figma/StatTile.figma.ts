// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=53-521
// source=code/react/StatTile.tsx
// component=StatTile
import figma from 'figma'
const instance = figma.selectedInstance
// Text values go into JSX attributes: escape double quotes (JSX decodes the entity).
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const label = esc(instance.getString('Label'))
const trend = instance.getEnum('Trend', { 'Up': 'up', 'Down': 'down', 'Neutral': 'neutral' })
const value = esc(instance.getString('Value'))
// The delta line is a plain text layer (copy differs per Trend variant), read from the layer itself.
const deltaLayer = instance.findText('delta-label')
const delta = esc(deltaLayer && typeof deltaLayer === 'object' && 'textContent' in deltaLayer ? deltaLayer.textContent : '')

// Lucide icons have no Code Connect of their own: map the swapped icon's name (icon/calendar-check) to its lucide-react export.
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
const icon = toIcon(instance.getInstanceSwap('Icon'))

export default {
  example: figma.code`<StatTile label="${label}" value="${value}" delta="${delta}" trend="${trend}"${icon ? figma.code` icon={${icon}}` : ''} />`,
  imports: ['import { StatTile } from "@one-ds/react"', ...(lucide.length ? [`import { ${lucide.join(', ')} } from "lucide-react"`] : [])],
  id: 'stat-tile',
  metadata: { nestable: true },
}
