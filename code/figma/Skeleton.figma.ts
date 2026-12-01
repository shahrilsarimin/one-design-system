// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=57-453
// source=code/react/Skeleton.tsx
// component=Skeleton
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const type = instance.getEnum('Type', { 'Row': 'row', 'Card': 'card', 'Text': 'text', 'List': 'list', 'Media': 'card', 'Table': 'list', 'Chart': 'card', 'Profile': 'row', 'Form': 'text', 'Feed': 'list', 'Tile': 'card' })
export default {
  example: figma.code`<Skeleton type="${type}" label="Loading bookings" />`,
  imports: ['import { Skeleton } from "@one-ds/react"'], id: 'skeleton', metadata: { nestable: true },
}
