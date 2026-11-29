// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=233-5342
// source=code/react/Gradient.tsx
// component=Gradient
import figma from 'figma'
const instance = figma.selectedInstance

const tone = instance.getEnum('Tone', {
  'Blossom': 'blossom',
  'Indigo': 'indigo',
  'Sunset': 'sunset',
  'Ocean': 'ocean',
  'Forest': 'forest',
  'Berry': 'berry',
})

export default {
  example: figma.code`<Gradient tone="${tone}" />`,
  imports: ['import { Gradient } from "@one-ds/react"'],
  id: 'gradient',
  metadata: { nestable: true },
}
