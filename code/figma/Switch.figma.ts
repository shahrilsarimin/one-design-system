// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-289
// source=code/react/Switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const checked = instance.getEnum('Value', { 'Off': 'false', 'On': 'true' })
const disabled = instance.getEnum('State', { 'Default': false, 'Disabled': true })
export default {
  example: figma.code`<Switch label="Notify me" checked={${checked}}${disabled ? ' disabled' : ''} onChange={() => {}} />`,
  imports: ['import { Switch } from "@one-ds/react"'], id: 'switch', metadata: { nestable: true },
}
