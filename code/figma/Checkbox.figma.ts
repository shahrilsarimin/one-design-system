// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-207
// source=code/react/Checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const checked = instance.getEnum('Value', { 'Off': 'false', 'On': 'true', 'Mixed': '"mixed"' })
const disabled = instance.getEnum('State', { 'Default': false, 'Disabled': true })
const label = esc(instance.getString('Label'))
const desc = instance.getBoolean('Show description') ? ` description="${esc(instance.getString('Description'))}"` : ''
export default {
  example: figma.code`<Checkbox label="${label}"${desc} checked={${checked}}${disabled ? ' disabled' : ''} onChange={() => {}} />`,
  imports: ['import { Checkbox } from "@one-ds/react"'], id: 'checkbox', metadata: { nestable: true },
}
