// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=781-1399
// source=code/react/CardInput.tsx
// component=CardInput
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const error = instance.getEnum('State', { 'Error': true }) === true
const label = esc(instance.getString('Label'))
const helper = instance.getBoolean('Show helper') ? ` helper="${esc(instance.getString('Helper'))}"` : ''
export default {
  example: figma.code`<CardInput label="${label}" value={card} onChange={setCard}${helper}${error ? ' error="Check the card number"' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { CardInput } from "@one-ds/react"'], id: 'cardinput', metadata: { nestable: true },
}
