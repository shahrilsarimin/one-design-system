// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=240-392
// source=code/react/DeviceChrome.tsx
// component=BrowserBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// OS changes only the window controls: macOS traffic lights or Windows caption buttons.
const url = esc(instance.getString('URL'))
const tabTitle = esc(instance.getString('Tab title'))
const tone = instance.getEnum('Tone', { 'Default': 'default', 'Dark': 'dark' })
const os = instance.getEnum('OS', { 'macOS': 'macos', 'Windows': 'windows' })

export default {
  example: figma.code`<BrowserBar browser="chrome" url="${url}" tabTitle="${tabTitle}" tone="${tone}"${os === 'windows' ? ' os="windows"' : ''} />`,
  imports: ['import { BrowserBar } from "@one-ds/react"'],
  id: 'browser-bar-chrome',
  metadata: { nestable: true },
}
