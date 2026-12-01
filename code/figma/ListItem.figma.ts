// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=53-591
// source=code/react/ListItem.tsx
// component=ListItem
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const type = instance.getEnum('Type', { 'Navigation': 'navigation', 'Value': 'value', 'Toggle': 'toggle' })
const title = esc(instance.getString('Title'))
const sub = instance.getBoolean('Show subtitle') ? ` subtitle="${esc(instance.getString('Subtitle'))}"` : ''
const value = type === 'value' ? ` value="${esc(instance.getString('Value'))}"` : ''
const divider = instance.getBoolean('Show divider') ? ' divider' : ''
const disabled = instance.getEnum('State', { 'Default': false, 'Pressed': false, 'Disabled': true })
export default {
  example: figma.code`<ListItem type="${type}" title="${title}"${sub}${value}${divider}${disabled ? ' disabled' : ''}${type === 'toggle' ? ' checked onToggle={() => {}}' : ''} />`,
  imports: ['import { ListItem } from "@one-ds/react"'], id: 'list-item', metadata: { nestable: true },
}
