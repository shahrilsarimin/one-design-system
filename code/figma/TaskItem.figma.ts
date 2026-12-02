// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=817-2183
// source=code/react/TaskItem.tsx
// component=TaskItem
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

const done = instance.getEnum('State', { 'Done': true }) === true
const overdue = instance.getEnum('State', { 'Overdue': true }) === true
export default {
  example: figma.code`<TaskItem title={task.title} due={task.due} done={${done}}${overdue ? ' overdue' : ''} onToggle={setDone} />`,
  imports: ['import { TaskItem } from "@one-ds/react"'], id: 'taskitem', metadata: { nestable: true },
}
