// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=233-5342
// source=code/react/Gradient.tsx
// component=Gradient
import figma from 'figma'
const instance = figma.selectedInstance

const tone = instance.getEnum('Tone', { 'Dusk': 'dusk', 'Ember': 'ember', 'Lilac': 'lilac', 'Mist': 'mist' })

const accent = instance.getBoolean('Show accent')

export default {
  example: figma.code`<Gradient tone="${tone}"${accent ? '' : ' accent={false}'} />`,
  imports: ['import { Gradient } from "@one-ds/react"'],
  id: 'gradient',
  metadata: { nestable: true },
}
