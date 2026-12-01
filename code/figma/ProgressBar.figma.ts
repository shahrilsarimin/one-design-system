// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=57-343
// source=code/react/ProgressBar.tsx
// component=ProgressBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const value = instance.getEnum('Value', { '0': 0, '25': 25, '50': 50, '75': 75, '100': 100 })
const label = esc(instance.getString('Label'))
export default {
  example: figma.code`<ProgressBar label="${label}" value={${value}} />`,
  imports: ['import { ProgressBar } from "@one-ds/react"'], id: 'progress-bar', metadata: { nestable: true },
}
