// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=778-1562
// source=code/react/PasswordField.tsx
// component=PasswordField
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const error = instance.getEnum('State', { 'Error': true }) === true
const label = esc(instance.getString('Label'))
const helper = instance.getBoolean('Show helper') ? ` helper="${esc(instance.getString('Helper'))}"` : ''
const strength = instance.getBoolean('Show strength')
export default {
  example: figma.code`<PasswordField label="${label}"${helper}${strength ? ' isNew showStrength' : ''}${error ? ' error="Use at least 8 characters"' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { PasswordField } from "@one-ds/react"'], id: 'passwordfield', metadata: { nestable: true },
}
