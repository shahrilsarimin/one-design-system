// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=57-151
// source=code/react/Alert.tsx
// component=Alert
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const tone = instance.getEnum('Tone', { 'Info': 'info', 'Success': 'success', 'Warning': 'warning', 'Error': 'error' })
const close = instance.getBoolean('Show close')
export default {
  example: figma.code`<Alert tone="${tone}" title="Why the new date?"${close ? ' onClose={() => {}}' : ''}>We need one more check. You don't need to do anything.</Alert>`,
  imports: ['import { Alert } from "@one-ds/react"'], id: 'alert', metadata: { nestable: true },
}
