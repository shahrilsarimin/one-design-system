// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=255-1232
// source=code/react/ActionBar.tsx
// component=ActionBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const count = esc(instance.getString('Count'))
export default {
  example: figma.code`<ActionBar count={selected.length} onClear={clearSelection}><Button size="sm" variant="secondary">Archive</Button></ActionBar>`,
  imports: ['import { ActionBar, Button } from "@one-ds/react"'], id: 'actionbar', metadata: { nestable: false },
}
