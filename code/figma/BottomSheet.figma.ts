// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=58-350
// source=code/react/BottomSheet.tsx
// component=BottomSheet
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const title = esc(instance.getString('Title'))
const showClose = instance.getBoolean('Show close')
export default {
  example: figma.code`<BottomSheet open={open} title="${title}" onClose={close}${showClose ? '' : ' showClose={false}'}>{/* rows */}</BottomSheet>`,
  imports: ['import { BottomSheet } from "@one-ds/react"'], id: 'bottomsheet', metadata: { nestable: false },
}
