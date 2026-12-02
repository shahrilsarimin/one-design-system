// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=417-719
// source=code/react/Scrim.tsx
// component=Scrim
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const tone = instance.getEnum('Tone', { 'Dark': 'dark', 'Light': 'light' })
const spinner = instance.getBoolean('Show spinner')
export default {
  example: figma.code`<Scrim tone="${tone}"${spinner ? ' spinner' : ''} />`,
  imports: ['import { Scrim } from "@one-ds/react"'], id: 'scrim', metadata: { nestable: false },
}
