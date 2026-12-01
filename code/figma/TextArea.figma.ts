// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=44-229
// source=code/react/TextArea.tsx
// component=TextArea
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const label = esc(instance.getString('Label'))
const state = instance.getEnum('State', { 'Default': 'default', 'Focus': 'default', 'Error': 'error', 'Disabled': 'disabled' })
export default {
  example: figma.code`<TextArea label="${label}" maxLength={280}${state === 'error' ? ' error="Add a few words"' : ''}${state === 'disabled' ? ' disabled' : ''} />`,
  imports: ['import { TextArea } from "@one-ds/react"'], id: 'text-area', metadata: { nestable: true },
}
