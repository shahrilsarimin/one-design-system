// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=239-304
// source=code/react/DeviceChrome.tsx
// component=BrowserBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const url = esc(instance.getString('URL'))
const tone = instance.getEnum('Tone', { 'Default': 'default', 'Dark': 'dark' })

export default {
  example: figma.code`<BrowserBar browser="safari-macos" url="${url}" tone="${tone}" />`,
  imports: ['import { BrowserBar } from "@one-ds/react"'],
  id: 'safari-toolbar-macos',
  metadata: { nestable: true },
}
