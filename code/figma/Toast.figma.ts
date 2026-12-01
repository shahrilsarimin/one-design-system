// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=57-254
// source=code/react/Toast.tsx
// component=Toast
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const type = instance.getEnum('Type', { 'Success': 'success', 'Error': 'error', 'With undo': 'undo', 'Loading': 'loading' })
const message = esc(instance.getString('Message'))
export default {
  example: figma.code`<Toast type="${type}" message="${message}"${type === 'undo' ? ' onUndo={() => {}}' : ''} />`,
  imports: ['import { Toast } from "@one-ds/react"'], id: 'toast', metadata: { nestable: true },
}
