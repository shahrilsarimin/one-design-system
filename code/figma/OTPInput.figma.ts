// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-575
// source=code/react/OTPInput.tsx
// component=OTPInput
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const error = instance.getEnum('State', { 'Error': true }) === true
const helper = instance.getBoolean('Show helper')
export default {
  example: figma.code`<OTPInput label="Enter the 6-digit code" value={code} onChange={setCode}${helper ? ' helper="Sent by SMS"' : ''}${error ? ' error="That code didn\'t match"' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { OTPInput } from "@one-ds/react"'], id: 'otpinput', metadata: { nestable: true },
}
