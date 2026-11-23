// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=234-672
// source=code/react/ImagePlaceholder.tsx
// component=ImagePlaceholder
import figma from 'figma'
const instance = figma.selectedInstance

const ratio = instance.getEnum('Ratio', { '16:9': '16:9', '4:3': '4:3', '1:1': '1:1', '3:4': '3:4', '9:16': '9:16' })
const showLabel = instance.getBoolean('Show label')
const showIcon = instance.getBoolean('Show icon')

export default {
  example: figma.code`<ImagePlaceholder ratio="${ratio}"${showLabel ? '' : ' showLabel={false}'}${showIcon ? '' : ' showIcon={false}'} />`,
  imports: ['import { ImagePlaceholder } from "@one-ds/react"'],
  id: 'image-placeholder',
  metadata: { nestable: true },
}
