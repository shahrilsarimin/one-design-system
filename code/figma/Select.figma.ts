// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=44-355
// source=code/react/Select.tsx
// component=Select
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const label = esc(instance.getString('Label'))
const value = esc(instance.getString('Value'))
const state = instance.getEnum('State', { 'Default': 'default', 'Focus': 'default', 'Error': 'error', 'Disabled': 'disabled' })
export default {
  example: figma.code`<Select label="${label}" options={[{ value: "1", label: "${value}" }]}${state === 'error' ? ' error="Choose an option"' : ''}${state === 'disabled' ? ' disabled' : ''} />`,
  imports: ['import { Select } from "@one-ds/react"'], id: 'select', metadata: { nestable: true },
}
