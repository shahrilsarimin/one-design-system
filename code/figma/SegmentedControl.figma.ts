// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=45-336
// source=code/react/SegmentedControl.tsx
// component=SegmentedControl
import figma from 'figma'
const instance = figma.selectedInstance
// Options sit in a JS array and the value in a JS expression, so both are JSON strings (no HTML entities).

// One Selection axis ("2 of 3") holds both the option count and the selected option, so no impossible pair exists.
const pick = (instance.getEnum('Selection', {
  '1 of 2': [1, 2], '2 of 2': [2, 2], '1 of 3': [1, 3], '2 of 3': [2, 3], '3 of 3': [3, 3],
  '1 of 4': [1, 4], '2 of 4': [2, 4], '3 of 4': [3, 4], '4 of 4': [4, 4],
}) ?? [1, 2]) as number[]
const selected = pick[0], count = pick[1]
const disabled = instance.getEnum('State', { 'Default': false, 'Disabled': true })
const o = [instance.getString('Option 1'), instance.getString('Option 2'), instance.getString('Option 3'), instance.getString('Option 4')].map(x => String(x ?? '')).slice(0, count)
const value = o[Math.min(selected, count) - 1]
const list = o.map(x => JSON.stringify(x)).join(', ')

export default {
  example: figma.code`<SegmentedControl label="View" options={[${list}]} value={${JSON.stringify(value)}}${disabled ? ' disabled' : ''} onChange={setView} />`,
  imports: ['import { SegmentedControl } from "@one-ds/react"'],
  id: 'segmented-control',
  metadata: { nestable: true },
}
