// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=237-1068
// source=code/react/DeviceChrome.tsx
// component=StatusBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const platform = instance.getEnum('Platform', { 'iOS': 'ios', 'iPadOS': 'ipados', 'Android': 'android' })
const tone = instance.getEnum('Tone', { 'Default': 'default', 'Dark': 'dark' })
const time = esc(instance.getString('Time'))
const showBackground = instance.getBoolean('Show background')

export default {
  example: figma.code`<StatusBar platform="${platform}" tone="${tone}" time="${time}"${showBackground ? '' : ' showBackground={false}'} />`,
  imports: ['import { StatusBar } from "@one-ds/react"'],
  id: 'status-bar',
  metadata: { nestable: true },
}
