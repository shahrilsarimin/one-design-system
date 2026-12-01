// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=58-225
// source=code/react/Dialog.tsx
// component=Dialog
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const type = instance.getEnum('Type', { 'Confirm': 'confirm', 'Destructive': 'destructive', 'Form': 'form' })
const title = esc(instance.getString('Title'))
export default {
  example: figma.code`<Dialog open title="${title}" onClose={() => {}} actions={<><Button variant="secondary">Cancel</Button><Button variant="${type === 'destructive' ? 'danger' : 'primary'}">${type === 'destructive' ? 'Delete' : 'Confirm'}</Button></>} />`,
  imports: ['import { Dialog, Button } from "@one-ds/react"'], id: 'dialog', metadata: { nestable: false },
}
