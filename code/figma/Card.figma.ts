// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=53-138
// source=code/react/Card.tsx
// component=Card
import figma from 'figma'
const instance = figma.selectedInstance
// Text values go into JSX attributes: escape double quotes (JSX decodes the entity).
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
// Text values used as JSX children: plain text stays as is; text with { } < > or & becomes a JS string expression.
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const variant = instance.getEnum('Style', { 'Outlined': 'outlined', 'Stone': 'stone', 'Elevated': 'elevated' })
// Hover is a runtime state; only Disabled maps to a prop.
const disabled = instance.getEnum('State', { 'Default': false, 'Hover': false, 'Disabled': true })
const eyebrow = instance.getBoolean('Show eyebrow') ? esc(instance.getString('Eyebrow')) : ''
const title = esc(instance.getString('Title'))
const body = esc(instance.getString('Body'))
const footer = instance.getBoolean('Show footer')
const meta = footer ? esc(instance.getString('Meta')) : ''
const action = footer ? child(instance.getString('Action')) : ''

export default {
  example: figma.code`<Card variant="${variant}"${eyebrow ? figma.code` eyebrow="${eyebrow}"` : ''} title="${title}" body="${body}"${meta ? figma.code` meta="${meta}"` : ''}${action ? figma.code` action={<Button variant="ghost" size="sm">${action}</Button>}` : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Card, Button } from "@one-ds/react"'],
  id: 'card',
  metadata: { nestable: true },
}
