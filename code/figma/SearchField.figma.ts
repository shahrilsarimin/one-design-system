// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=44-293
// source=code/react/SearchField.tsx
// component=SearchField
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const size = instance.getEnum('Size', { 'Large': 'lg', 'Medium': 'md' })
const placeholder = esc(instance.getString('Placeholder'))
const disabled = instance.getEnum('State', { 'Default': false, 'Focus': false, 'Filled': false, 'Disabled': true })
export default {
  example: figma.code`<SearchField size="${size}" placeholder="${placeholder}"${disabled ? ' disabled' : ''} icon={<Search aria-hidden strokeWidth={1.5} />} />`,
  imports: ['import { SearchField } from "@one-ds/react"', 'import { Search } from "lucide-react"'], id: 'search-field', metadata: { nestable: true },
}
