// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=56-764
// source=code/react/ConsentRow.tsx
// component=ConsentRow
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const checked = instance.getEnum('Value', { 'On': true }) === true
const title = esc(instance.getString('Title'))
const desc = esc(instance.getString('Description'))
export default {
  example: figma.code`<ConsentRow title="${title}" description="${desc}" checked={${checked}} onChange={setConsent} />`,
  imports: ['import { ConsentRow } from "@one-ds/react"'], id: 'consentrow', metadata: { nestable: true },
}
