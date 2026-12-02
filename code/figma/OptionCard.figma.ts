// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=256-443
// source=code/react/OptionCard.tsx
// component=OptionCard
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const control = instance.getEnum('Control', { 'Radio': 'radio', 'Checkbox': 'checkbox' })
const checked = instance.getEnum('State', { 'Selected': true }) === true
const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const title = esc(instance.getString('Title'))
const desc = esc(instance.getString('Description'))
const meta = instance.getBoolean('Show meta') ? ` meta="${esc(instance.getString('Meta'))}"` : ''
export default {
  example: figma.code`<OptionCard control="${control}" name="plan" title="${title}" description="${desc}"${meta} checked={${checked}}${disabled ? ' disabled' : ''} onChange={() => {}} />`,
  imports: ['import { OptionCard } from "@one-ds/react"'], id: 'optioncard', metadata: { nestable: true },
}
