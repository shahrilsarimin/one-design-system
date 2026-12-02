// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=43-174
// source=code/react/ButtonGroup.tsx
// component=ButtonGroup
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const layout = instance.getEnum('Layout', { 'Inline': 'inline', 'Stacked': 'stacked' })
export default {
  example: figma.code`<ButtonGroup layout="${layout}"><Button variant="secondary">Cancel</Button><Button>Confirm</Button></ButtonGroup>`,
  imports: ['import { ButtonGroup, Button } from "@one-ds/react"'], id: 'buttongroup', metadata: { nestable: true },
}
