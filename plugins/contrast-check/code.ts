// DS Contrast Check
// For every visible text layer in the selection, composites the solid fills
// behind it (ancestor fills and covering sibling layers below it) and checks WCAG 2.2 AA:
// 4.5:1 for normal text, 3:1 for large text (24px+, or 18.66px+ bold).
// Results are listed in the panel; failing layers can be selected.

const PANEL_WIDTH = 320
const MAX_TEXT = 600

type UiMessage = { type: 'resize'; height: number } | { type: 'run' } | { type: 'select'; ids: string[] }

figma.showUI(__html__, { width: PANEL_WIDTH, height: 360, themeColors: true })
figma.root.setRelaunchData({ open: 'Check text contrast in a selection' })

function lum(c: RGB): number {
  const f = (v: number) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
}
function ratio(a: RGB, b: RGB): number {
  const la = lum(a), lb = lum(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}
function blend(fg: RGB, alpha: number, bg: RGB): RGB {
  return { r: fg.r * alpha + bg.r * (1 - alpha), g: fg.g * alpha + bg.g * (1 - alpha), b: fg.b * alpha + bg.b * (1 - alpha) }
}
function topSolid(paints: ReadonlyArray<Paint> | PluginAPI['mixed']): SolidPaint | null {
  if (paints === figma.mixed || !Array.isArray(paints)) return null
  for (let i = paints.length - 1; i >= 0; i--) {
    const p = paints[i]
    if (p.visible !== false && p.type === 'SOLID' && (p.opacity ?? 1) > 0) return p
  }
  return null
}
function covers(outer: Rect | null, inner: Rect | null): boolean {
  if (!outer || !inner) return false
  return outer.x <= inner.x && outer.y <= inner.y && outer.x + outer.width >= inner.x + inner.width && outer.y + outer.height >= inner.y + inner.height
}
// Composites one layer's fills over bg. Returns null when a gradient or image is the top visible fill (not measured).
function paint(n: SceneNode, bg: RGB): RGB | null {
  if (!('fills' in n)) return bg
  const fills = (n as GeometryMixin).fills
  if (Array.isArray(fills)) { const vis = fills.filter(p => p.visible !== false && (p.opacity ?? 1) > 0); const top = vis[vis.length - 1]; if (top && top.type !== 'SOLID') return null }
  const s = topSolid(fills)
  return s ? blend(s.color, (s.opacity ?? 1) * ('opacity' in n ? (n as BlendMixin).opacity : 1), bg) : bg
}
// The canvas colour behind top-level frames: the page background, white when it is not a solid colour.
function pageBackground(): RGB {
  const s = topSolid(figma.currentPage.backgrounds)
  return s ? { r: s.color.r, g: s.color.g, b: s.color.b } : { r: 1, g: 1, b: 1 }
}
// Composites, from the outermost ancestor inward, each ancestor's fills and then every visible sibling that sits
// below the path (lower in the layer list) and fully covers the text, such as a rectangle drawn behind a label.
function background(node: SceneNode): RGB | null {
  let bg: RGB | null = pageBackground()
  const box = node.absoluteBoundingBox
  const path: SceneNode[] = [node]
  let p: BaseNode | null = node.parent
  while (p && p.type !== 'PAGE' && p.type !== 'DOCUMENT') { path.push(p as SceneNode); p = p.parent }
  for (let i = path.length - 1; i >= 1; i--) {
    const anc = path[i]
    bg = paint(anc, bg as RGB)
    if (!bg) return null
    if (!('children' in anc)) continue
    const kids = (anc as ChildrenMixin).children as ReadonlyArray<SceneNode>
    const stop = kids.indexOf(path[i - 1])
    for (let k = 0; k < stop; k++) {
      const sib = kids[k]
      if (!sib.visible || sib.type === 'TEXT' || !covers(sib.absoluteBoundingBox, box)) continue
      bg = paint(sib, bg as RGB)
      if (!bg) return null
    }
  }
  return bg
}

function texts(): TextNode[] {
  const out: TextNode[] = []
  const stack = [...figma.currentPage.selection] as SceneNode[]
  while (stack.length && out.length < MAX_TEXT) {
    const n = stack.pop() as SceneNode
    if (!n.visible) continue
    if (n.type === 'TEXT') out.push(n)
    else if ('children' in n) stack.push(...(n.children as SceneNode[]))
  }
  return out
}

function run() {
  const nodes = texts()
  if (nodes.length === 0) { figma.ui.postMessage({ type: 'result', error: 'Select a frame or text layers first.' }); return }
  const rows: { id: string; name: string; ratio: number; need: number; pass: boolean; sample: string }[] = []
  let skipped = 0
  for (const t of nodes) {
    const fill = topSolid(t.fills)
    if (!fill || t.fontSize === figma.mixed) { skipped++; continue }
    const bg = background(t)
    if (!bg) { skipped++; continue }
    const fg = blend(fill.color, (fill.opacity ?? 1) * t.opacity, bg)
    const size = t.fontSize as number
    const weight = t.fontWeight === figma.mixed ? 400 : (t.fontWeight as number)
    const large = size >= 24 || (size >= 18.66 && weight >= 700)
    const need = large ? 3 : 4.5
    const r = ratio(fg, bg)
    rows.push({ id: t.id, name: t.name, ratio: Math.round(r * 100) / 100, need, pass: r >= need, sample: t.characters.slice(0, 40) })
  }
  rows.sort((a, b) => Number(a.pass) - Number(b.pass) || a.ratio - b.ratio)
  figma.ui.postMessage({ type: 'result', rows, skipped, capped: nodes.length >= MAX_TEXT })
}

figma.ui.onmessage = async (m: UiMessage) => {
  if (m.type === 'resize') { figma.ui.resize(PANEL_WIDTH, Math.max(140, Math.min(900, Math.round(m.height)))); return }
  if (m.type === 'run') { try { run() } catch (e) { figma.ui.postMessage({ type: 'result', error: "Couldn't check contrast in this selection: " + (e instanceof Error ? e.message : String(e)) }) } return }
  if (m.type === 'select') {
    const found: SceneNode[] = []
    for (const id of m.ids.slice(0, 200)) { const n = await figma.getNodeByIdAsync(id); if (n && 'visible' in n) found.push(n as SceneNode) }
    if (found.length) { figma.currentPage.selection = found; figma.viewport.scrollAndZoomIntoView(found) }
  }
}
