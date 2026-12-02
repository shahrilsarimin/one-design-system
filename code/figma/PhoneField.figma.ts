// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-489
// source=code/react/PhoneField.tsx
// component=PhoneField
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const error = instance.getEnum('State', { 'Error': true }) === true
const label = esc(instance.getString('Label'))
const code = esc(instance.getString('Country code'))
export default {
  example: figma.code`<PhoneField label="${label}" countryCode="${code}"${error ? ' error="Check the number"' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { PhoneField } from "@one-ds/react"'], id: 'phonefield', metadata: { nestable: true },
}
