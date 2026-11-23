// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=73-3177
// source=code/react/Kbd.tsx
// component=Kbd
import figma from 'figma'
const instance = figma.selectedInstance
// Text values go into JSX attributes: escape double quotes (JSX decodes the entity).
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
// Text values used as JSX children: plain text stays as is; text with { } < > or & becomes a JS string expression.
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const keys = child(instance.getString('Keys'))
const size = instance.getEnum('Size', { 'Small': 'sm', 'Medium': 'md' })

export default {
  example: size === 'md' ? figma.code`<Kbd size="md">${keys}</Kbd>` : figma.code`<Kbd>${keys}</Kbd>`,
  imports: ['import { Kbd } from "@one-ds/react"'],
  id: 'kbd',
  metadata: { nestable: true },
}
