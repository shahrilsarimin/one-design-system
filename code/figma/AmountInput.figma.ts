// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-637
// source=code/react/AmountInput.tsx
// component=AmountInput
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const error = instance.getEnum('State', { 'Error': true }) === true
const currency = esc(instance.getString('Currency code'))
const balance = esc(instance.getString('Balance'))
export default {
  example: figma.code`<AmountInput label="Amount" currency="${currency}" balance="${balance}"${error ? ' error="More than your balance"' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { AmountInput } from "@one-ds/react"'], id: 'amountinput', metadata: { nestable: true },
}
