// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=43-353
// source=code/react/QuickAction.tsx
// component=QuickAction
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const tone = instance.getEnum('Style', { 'Stone': 'stone', 'Primary': 'primary' })
const disabled = instance.getEnum('State', { 'Disabled': true }) === true
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<QuickAction icon={<Plus />} label="${label}" tone="${tone}"${disabled ? ' disabled' : ''} />`,
  imports: ['import { QuickAction } from "@one-ds/react"'], id: 'quickaction', metadata: { nestable: true },
}
