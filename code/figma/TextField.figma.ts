// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=44-171
// source=code/react/TextField.tsx
// component=TextField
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

// A hidden label still names the field: emit aria-label so the snippet compiles and stays accessible.
const showLabel = instance.getBoolean('Show label')
const label = esc(instance.getString('Label'))
const value = esc(instance.getString('Value'))
const state = instance.getEnum('State', { 'Default': 'default', 'Hover': 'default', 'Focus': 'default', 'Filled': 'default', 'Error': 'error', 'Disabled': 'disabled' })
const helper = instance.getBoolean('Show helper')
const icon = instance.getBoolean('Show icon start') ? instance.getInstanceSwap('Icon start') : null
const iconCode = toIcon(icon)

export default {
  example: figma.code`<TextField${showLabel ? figma.code` label="${label}"` : figma.code` aria-label="${label}"`} defaultValue="${value}"${state === 'error' ? ' error="Check this field"' : ''}${helper && state !== 'error' ? ' helper="Helper text"' : ''}${state === 'disabled' ? ' disabled' : ''}${iconCode ? figma.code` iconStart={${iconCode}}` : ''} />`,
  imports: ['import { TextField } from "@one-ds/react"', ...(lucide.length ? [`import { ${lucide.join(', ')} } from "lucide-react"`] : [])],
  id: 'text-field',
  metadata: { nestable: true },
}
