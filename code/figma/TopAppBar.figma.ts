// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=50-604
// source=code/react/TopAppBar.tsx
// component=TopAppBar
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const large = instance.getEnum('Type', { 'Standard': false, 'Large': true })
const title = esc(instance.getString('Title'))
const back = instance.getBoolean('Show leading')
const sub = instance.getBoolean('Show subtitle') ? ` subtitle="${esc(instance.getString('Subtitle'))}"` : ''
export default {
  example: figma.code`<TopAppBar title="${title}"${sub}${large ? ' large' : ''}${back ? ' onBack={() => history.back()}' : ''} />`,
  imports: ['import { TopAppBar } from "@one-ds/react"'], id: 'top-app-bar', metadata: { nestable: true },
}
