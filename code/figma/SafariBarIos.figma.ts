// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=239-227
// source=code/react/DeviceChrome.tsx
// component=BrowserBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const url = esc(instance.getString('URL'))
const tone = instance.getEnum('Tone', { 'Default': 'default', 'Dark': 'dark' })
const glass = instance.getEnum('Material', { 'Glass': true, 'Solid': false })

export default {
  example: figma.code`<BrowserBar browser="safari-ios" url="${url}" tone="${tone}"${glass ? ' glass' : ''} />`,
  imports: ['import { BrowserBar } from "@one-ds/react"'],
  id: 'safari-bar-ios',
  metadata: { nestable: true },
}
