// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=863-1600
// source=code/react/StickyCTABar.tsx
// component=StickyCTABar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }


export default {
  example: figma.code`<StickyCTABar visible={heroOutOfView}><Button>Start free</Button></StickyCTABar>`,
  imports: ['import { StickyCTABar, Button } from "@one-ds/react"'], id: 'stickyctabar', metadata: { nestable: false },
}
