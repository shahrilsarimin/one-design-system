// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=237-1073
// source=code/react/DeviceChrome.tsx
// component=HomeIndicator
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const device = instance.getEnum('Device', { 'iPhone': 'iphone', 'iPad': 'ipad' })
const tone = instance.getEnum('Tone', { 'Default': 'default', 'Dark': 'dark' })
const showBackground = instance.getBoolean('Show background')

export default {
  example: figma.code`<HomeIndicator device="${device}" tone="${tone}"${showBackground ? '' : ' showBackground={false}'} />`,
  imports: ['import { HomeIndicator } from "@one-ds/react"'],
  id: 'home-indicator',
  metadata: { nestable: true },
}
