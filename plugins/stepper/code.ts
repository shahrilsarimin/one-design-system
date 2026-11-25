// One · Stepper — builds Stepper (wizard) layouts from the DS · 02 Core Components library.
// Every layer it makes is a linked library instance (Stepper (wizard) with its Steps slot),
// spacing is bound to the space tokens, and connectors reuse the library's bound paints.
const PANEL = 320
const PKEY = 'oneStepper'
const SET_KEY = '95dfff416aa0ff933d9b73b2c06ccdceb717e1fd' // Stepper (wizard)
const GAP_KEY = '977fa756d2a9b3252e26c375e23d91ad6fa3191e' // space/stack/lg
const MAX_STEPS = 10

type Cfg = { flow: string; steps: string[]; viewport: 'Desktop' | 'Mobile' | 'Both'; labels: boolean; error: boolean; done: boolean }
type UiMessage =
  | { type: 'ready' }
  | { type: 'resize'; height: number }
  | { type: 'insert'; cfg: Cfg }
  | { type: 'update'; cfg: Cfg }

figma.showUI(__html__, { width: PANEL, height: 560, themeColors: true })
try { figma.root.setRelaunchData({ [figma.pluginId || 'stepper']: 'Build a stepper with any number of steps' }) } catch (_e) {}

const post = (type: string, extra?: object) => figma.ui.postMessage(Object.assign({ type }, extra || {}))

function mine(n: SceneNode | undefined): Cfg | null {
  if (!n || n.type !== 'FRAME') return null
  try { const d = JSON.parse(n.getPluginData(PKEY) || 'null'); return d && d.v === 1 ? d.cfg : null } catch (_e) { return null }
}
function sel() { const s = figma.currentPage.selection; const c = s.length === 1 ? mine(s[0]) : null; post('selection', { updatable: !!c, saved: c }) }
figma.on('selectionchange', sel)

function pk(node: InstanceNode, prefix: string): string | undefined {
  return Object.keys(node.componentProperties).find(k => k === prefix || k.startsWith(prefix + '#'))
}
function variantOf(set: ComponentSetNode, vp: string, cur: string, status: string): ComponentNode {
  const c = set.children.find(x => x.name === 'Viewport=' + vp + ', Current=' + cur + ', Status=' + status) ||
    set.children.find(x => x.name.includes('Viewport=' + vp))
  if (!c) throw new Error('Stepper (wizard) has no ' + vp + ' variant.')
  return c as ComponentNode
}
async function loadTextFonts(node: SceneNode & ChildrenMixin) {
  const seen = new Set<string>()
  for (const t of node.findAllWithCriteria({ types: ['TEXT'] })) {
    for (const s of t.getStyledTextSegments(['fontName'])) {
      const k = JSON.stringify(s.fontName)
      if (!seen.has(k)) { seen.add(k); await figma.loadFontAsync(s.fontName) }
    }
  }
}
function connectorFills(set: ComponentSetNode) {
  const r1 = variantOf(set, 'Desktop', '4', 'Default').findAll(n => n.type === 'RECTANGLE' && n.name === 'connector')[0] as RectangleNode | undefined
  const r2 = variantOf(set, 'Desktop', '1', 'Default').findAll(n => n.type === 'RECTANGLE' && n.name === 'connector')[0] as RectangleNode | undefined
  type Fills = ReadonlyArray<Paint> | null
  const pick = (r: RectangleNode | undefined): Fills => (r && r.fills !== figma.mixed ? (r.fills as ReadonlyArray<Paint>) : null)
  return { done: pick(r1), up: pick(r2) }
}

type Mode = 'step' | 'error' | 'done'
async function desktopStepper(set: ComponentSetNode, steps: string[], i: number, mode: Mode, labels: boolean, fills: { done: ReadonlyArray<Paint> | null; up: ReadonlyArray<Paint> | null }) {
  const inst = variantOf(set, 'Desktop', '1', mode === 'error' ? 'Error' : 'Default').createInstance()
  const slot = inst.findAllWithCriteria({ types: ['SLOT'] })[0] as SlotNode | undefined
  if (!slot) { inst.remove(); throw new Error('Stepper (wizard) has no Steps slot yet. Accept the latest DS · 02 Core Components update, then try again.') }
  await loadTextFonts(inst)
  const stepTpl = slot.children.find(n => n.type === 'INSTANCE') as InstanceNode
  const connTpl = slot.children.find(n => n.type === 'RECTANGLE') as RectangleNode | undefined
  const old = slot.children.slice()
  const n = steps.length
  for (let k = 1; k <= n; k++) {
    slot.appendChild(stepTpl.clone())
    const st = slot.children[slot.children.length - 1] as InstanceNode
    const state = mode === 'done' ? 'Done' : k < i ? 'Done' : k === i ? (mode === 'error' ? 'Error' : 'Current') : 'Upcoming'
    const props: { [k: string]: string | boolean } = {}
    const kn = pk(st, 'Number'), kl = pk(st, 'Step label'), ks = pk(st, 'Show label'), kst = pk(st, 'State')
    if (kn) props[kn] = String(k)
    if (kl) props[kl] = steps[k - 1]
    if (ks) props[ks] = labels
    if (kst) props[kst] = state
    st.setProperties(props)
    st.name = 'step ' + k
    if (k < n && connTpl) {
      slot.appendChild(connTpl.clone())
      const cn = slot.children[slot.children.length - 1] as RectangleNode
      const f = mode === 'done' || k < i ? fills.done : fills.up
      if (f) cn.fills = f
      cn.name = 'connector'
    }
  }
  for (const o of old) o.remove()
  return inst
}
async function mobileStepper(set: ComponentSetNode, steps: string[], i: number, mode: Mode) {
  const inst = variantOf(set, 'Mobile', '1', mode === 'error' ? 'Error' : 'Default').createInstance()
  await loadTextFonts(inst)
  const n = steps.length, idx = mode === 'done' ? n : i
  const count = inst.findOne(t => t.type === 'TEXT' && t.name === 'step-count') as TextNode | null
  const name = inst.findOne(t => t.type === 'TEXT' && t.name === 'step-name') as TextNode | null
  if (count) count.characters = mode === 'done' ? 'All ' + n + ' steps done' : 'Step ' + idx + ' of ' + n + (mode === 'error' ? ' · Needs attention' : '')
  if (name) name.characters = steps[idx - 1]
  const seg = inst.findAllWithCriteria({ types: ['SLOT'] })[0] as SlotNode | undefined
  if (seg && seg.children.length) {
    const first = seg.children[0] as RectangleNode, last = seg.children[seg.children.length - 1] as RectangleNode
    const on = first.fills !== figma.mixed ? (first.fills as ReadonlyArray<Paint>) : null
    const off = last.fills !== figma.mixed ? (last.fills as ReadonlyArray<Paint>) : null
    const old = seg.children.slice()
    for (let k = 1; k <= n; k++) {
      seg.appendChild(first.clone())
      const r = seg.children[seg.children.length - 1] as RectangleNode
      const f = k <= idx ? on : off
      if (f) r.fills = f
      r.name = 'segment ' + k
    }
    for (const o of old) o.remove()
  }
  return inst
}

async function build(cfg: Cfg): Promise<{ wrap: FrameNode; made: number }> {
  let set: ComponentSetNode
  try { set = await figma.importComponentSetByKeyAsync(SET_KEY) } catch (_e) {
    throw new Error('Could not load Stepper (wizard) from DS · 02 Core Components. Turn the library on in Assets, then try again.')
  }
  let gap: Variable | null = null
  try { gap = await figma.variables.importVariableByKeyAsync(GAP_KEY) } catch (_e) { gap = null }
  const steps = cfg.steps.slice(0, MAX_STEPS)
  const fills = connectorFills(set)
  const wrap = figma.createFrame()
  wrap.layoutMode = 'VERTICAL'; wrap.primaryAxisSizingMode = 'AUTO'; wrap.counterAxisSizingMode = 'AUTO'
  wrap.fills = []; wrap.itemSpacing = 24; wrap.clipsContent = false
  if (gap) wrap.setBoundVariable('itemSpacing', gap)
  wrap.name = 'Stepper · ' + (cfg.flow || 'Flow')
  const states: { i: number; mode: Mode; label: string }[] = []
  for (let i = 1; i <= steps.length; i++) states.push({ i, mode: 'step', label: 'Step ' + i + ' · ' + steps[i - 1] })
  if (cfg.error) for (let i = 1; i <= steps.length; i++) states.push({ i, mode: 'error', label: 'Step ' + i + ' · ' + steps[i - 1] + ' · Error' })
  if (cfg.done) states.push({ i: steps.length, mode: 'done', label: 'All done' })
  let made = 0
  for (const s of states) {
    const row = figma.createFrame()
    row.layoutMode = 'HORIZONTAL'; row.primaryAxisSizingMode = 'AUTO'; row.counterAxisSizingMode = 'AUTO'
    row.counterAxisAlignItems = 'CENTER'; row.fills = []; row.itemSpacing = 24; row.clipsContent = false
    if (gap) row.setBoundVariable('itemSpacing', gap)
    row.name = s.label
    wrap.appendChild(row)
    if (cfg.viewport !== 'Mobile') { const d = await desktopStepper(set, steps, s.i, s.mode, cfg.labels, fills); row.appendChild(d); d.name = 'Stepper (wizard) · Desktop · ' + s.label; made++ }
    if (cfg.viewport !== 'Desktop') { const m = await mobileStepper(set, steps, s.i, s.mode); row.appendChild(m); m.name = 'Stepper (wizard) · Mobile · ' + s.label; made++ }
  }
  return { wrap, made }
}

function check(cfg: Cfg): string | null {
  const steps = cfg.steps.map(s => s.trim()).filter(Boolean)
  if (steps.length < 2) return 'Add at least 2 steps.'
  if (steps.length > MAX_STEPS) return 'Use ' + MAX_STEPS + ' steps or fewer. Long flows are easier to follow when grouped.'
  if (steps.some(s => s.length > 24)) return 'Keep each step name to 24 characters or fewer.'
  cfg.steps = steps
  return null
}

async function run(cfg: Cfg, replace: FrameNode | null) {
  const { wrap, made } = await build(cfg)
  if (replace && replace.parent) {
    const p = replace.parent
    p.insertChild(p.children.indexOf(replace), wrap)
    wrap.x = replace.x; wrap.y = replace.y
    replace.remove()
  } else {
    figma.currentPage.appendChild(wrap)
    const c = figma.viewport.center
    wrap.x = Math.round(c.x - wrap.width / 2); wrap.y = Math.round(c.y - wrap.height / 2)
  }
  wrap.setPluginData(PKEY, JSON.stringify({ v: 1, cfg }))
  try { wrap.setRelaunchData({ [figma.pluginId || 'stepper']: 'Change the steps of this stepper' }) } catch (_e) {}
  figma.currentPage.selection = [wrap]
  figma.viewport.scrollAndZoomIntoView([wrap])
  return { wrap, made }
}

figma.ui.onmessage = async (m: UiMessage) => {
  if (m.type === 'ready') { sel(); return }
  if (m.type === 'resize') { figma.ui.resize(PANEL, Math.max(240, Math.min(900, Math.round(m.height)))); return }
  const cfg = m.cfg
  const err = check(cfg)
  if (err) { post('status', { error: true, text: err }); return }
  try {
    if (m.type === 'insert') {
      const r = await run(cfg, null)
      post('status', { text: 'Made ' + r.made + ' linked steppers for ' + cfg.steps.length + ' steps.' })
    } else {
      const n = figma.currentPage.selection[0]
      if (!mine(n)) { post('status', { error: true, text: 'Select a stepper frame made with this plugin.' }); return }
      const r = await run(cfg, n as FrameNode)
      post('status', { text: 'Updated: ' + r.made + ' linked steppers.' })
    }
  } catch (e) {
    post('status', { error: true, text: e && (e as Error).message ? (e as Error).message : 'Something went wrong. Try again.' })
  }
  sel()
}
