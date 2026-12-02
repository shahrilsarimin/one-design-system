// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=382-671
// source=code/react/Cascader.tsx
// component=Cascader
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<Cascader label="${label}" options={tree} value={path} onChange={setPath}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Cascader } from "@one-ds/react"'], id: 'cascader', metadata: { nestable: true },
}
