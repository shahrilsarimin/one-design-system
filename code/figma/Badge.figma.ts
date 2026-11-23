// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=54-179
// source=code/react/Badge.tsx
// component=Badge
import figma from 'figma'
const instance = figma.selectedInstance
// Text values go into JSX attributes: escape double quotes (JSX decodes the entity).
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
// Text values used as JSX children: plain text stays as is; text with { } < > or & becomes a JS string expression.
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const label = child(instance.getString('Label'))
const tone = instance.getEnum('Tone', { 'Neutral': 'neutral', 'Inverse': 'inverse', 'Accent': 'accent', 'Success': 'success', 'Warning': 'warning', 'Error': 'error', 'Info': 'info' })

export default {
  example: figma.code`<Badge tone="${tone}">${label}</Badge>`,
  imports: ['import { Badge } from "@one-ds/react"'],
  id: 'badge',
  metadata: { nestable: true },
}
