// ===== One chart engine (shared by every One chart plugin) =====
const KEYS = {
  bar: '213ea7f8d3a11d71862e3a9f7b564ba0518c2734', line: '34eb44fcfa6ac49073538ffce74d4b857cdce463', area: '6d4e8364f6e006ea65d864f44cf363de76269454',
  donut: 'abfa2b686a1d1cbe260a0a3645e0f2fea6e59eac', spark: '531527da3d808bc611a8e13d9bc7b099d316a5b7', funnel: '85c50f333ffb0125a7f9235a30f99a7f69ed2091',
  heatmap: '71286cea97a647bdca71aac0e469fa38f3865525', stacked: '7a489714bd5f3d012f35849ebe63d479acb7697e', combo: '4edb87d8c215a0efc7fc6ec489ae2cb236d53b39',
  scatter: '4477fe007a59f4ffcedd42ba6a424c812820972a', histogram: '58f533bf99ab24a20962901c8eaa688985615b09', waterfall: '50b842930d3dbce803e8b2a63efdb6f407e58408',
  gauge: '791eca365342b8176ba6983fa73ff0f17a25d315', bullet: '5d7c3b86efbf5d54bf1d6c519d14d73ba31d058e', calendar: 'c1f5009d2804dd51da067c45e96a45a1be98aef9',
  treemap: '21395e7cdd6e31517539acd0957f5f3e90a337fd', radar: '845e15b8356af1cc103903724ca75389f281c881', box: '4af5ba28031fba5ec3319c277fae7df98b5fabcb',
  sankey: 'a41eaf5147fd4e1737c30f33c8587fad0958dbfd', gantt: '04daab0a0000fe0aeac666f834c9cd1596a065b2', candle: 'c1d1ec8efc99dd08dd7a3886a522877d18900d5b'
}
const N = (k, l, o) => Object.assign({ k, l, t: 'num' }, o || {})
const L = (k, l, o) => Object.assign({ k, l, t: 'text' }, o || {})
const SPECS = {
  bar: { name: 'Bar chart', axis: 'Orientation', types: ['Vertical', 'Horizontal'], cols: [L('label', 'Label'), N('value', 'Value', { alt: 'pct' }), N('pct', '%', { opt: 1 })], show: 1,
    rows: [['Mon', 26], ['Tue', 32], ['Wed', 29], ['Thu', 35], ['Fri', 38], ['Sat', 28], ['Sun', 17]], hint: 'One bar per row. Leave % empty to use each row\'s share of the total. Any row can take a % instead of a value (type 15 or 15%).' },
  histogram: { name: 'Histogram', axis: 'Type', types: ['Count', 'Density'], cols: [L('label', 'Bin'), N('value', 'Count')], show: 1,
    rows: [['0', 4], ['5', 9], ['10', 16], ['15', 22], ['20', 18], ['25', 12], ['30', 7], ['35', 4], ['40', 2], ['45', 1]], hint: 'One bin per row, in order. Bars touch, as a histogram should.' },
  line: { name: 'Line chart', axis: 'Series', types: ['Single', 'Compare'], cols: [L('label', 'Label'), N('value', 'Value'), N('b', 'Compare', { opt: 1 })], series: 'This month, Last month',
    rows: [['1 Nov', 120, 98], ['8 Nov', 138, 110], ['15 Nov', 131, 104], ['22 Nov', 152, 118], ['29 Nov', 166, 121]], hint: 'Fill Compare to draw a second line (Type switches to Compare).' },
  area: { name: 'Area chart', axis: 'Type', types: ['Single', 'Stacked'], cols: [L('label', 'Label'), N('value', 'Series 1'), N('b', 'Series 2', { opt: 1 })], series: 'Walk-in, Online',
    rows: [['Jan', 40, 22], ['Feb', 46, 30], ['Mar', 52, 34], ['Apr', 49, 41], ['May', 60, 46], ['Jun', 66, 52]], hint: 'Fill Series 2 to stack a second area on top.' },
  donut: { name: 'Donut and pie', axis: 'Type', sizes: ['Full', 'Half'], types: ['Donut', 'Pie'], cols: [L('label', 'Label'), N('value', 'Value', { alt: 'pct' }), N('pct', '%', { opt: 1 })], show: 1,
    rows: [['Chat', 52], ['Website', 25], ['Social', 14], ['Phone', 9]], hint: 'One slice per row, largest first. Leave % empty to work it out from the values. Any row can take its own % (15%, 30%, 25%): % rows keep their share, value-only rows share the rest, and if the % rows add up to less than 100 the rest stays empty. Size Half fits two side by side on mobile.' },
  spark: { name: 'Sparkline', axis: 'Trend', types: ['Auto'], cols: [L('label', 'Label', { opt: 1 }), N('value', 'Value')], noViewport: 1,
    rows: [['', 12], ['', 14], ['', 13], ['', 17], ['', 16], ['', 21]], hint: 'Values in order. Trend (up or down) follows the first and last value.' },
  funnel: { name: 'Funnel', axis: 'Type', types: ['Horizontal', 'Vertical'], cols: [L('label', 'Step'), N('value', 'Value', { alt: 'pct' }), N('pct', '%', { opt: 1 })],
    rows: [['Enquiries', 1200], ['Chats answered by AI', 1140], ['Bookings', 212], ['Showed up', 180]], hint: 'Steps from widest to narrowest. % defaults to share of the first step. Any step can take a % instead of a value (type 15 or 15%).' },
  heatmap: { name: 'Heatmap', axis: 'Type', types: ['Week × hour', 'Weekdays × hour'], cols: [L('label', 'Row'), L('vals', 'Values (comma separated)')],
    rows: [['Mon', '1,2,4,6,8,7,5,3,2,1'], ['Tue', '2,3,5,7,8,6,4,3,2,1'], ['Wed', '1,3,4,6,9,8,6,4,2,1'], ['Thu', '2,2,5,7,8,7,5,4,3,2'], ['Fri', '3,4,6,8,9,9,7,6,4,3'], ['Sat', '4,6,8,9,9,8,7,6,5,4'], ['Sun', '2,3,5,6,6,5,4,3,2,1']], hint: 'One row per day; one value per column, separated by commas. Shades follow the legend from Fewer to More.' },
  stacked: { name: 'Stacked bar chart', axis: 'Mode', types: ['Stacked', 'Grouped', '100%'], cols: [L('label', 'Label'), N('a', 'Series 1'), N('b', 'Series 2', { opt: 1 }), N('c', 'Series 3', { opt: 1 })], series: 'Walk-in, Online, Partner',
    rows: [['Jan', 30, 20, 10], ['Feb', 40, 15, 15], ['Mar', 25, 25, 12], ['Apr', 45, 22, 10], ['May', 35, 30, 17], ['Jun', 50, 20, 15]], hint: 'Up to three series per row. Name them under Series names.' },
  combo: { name: 'Combo chart', axis: 'Type', types: ['Bar and line', 'Target vs actual'], cols: [L('label', 'Label'), N('value', 'Bars'), N('b', 'Line or target')], series: 'Revenue (left axis), Margin % (right axis)',
    rows: [['Jan', 18, 24], ['Feb', 24, 28], ['Mar', 20, 26], ['Apr', 30, 32], ['May', 26, 35], ['Jun', 34, 38]], hint: 'Bar and line: the line uses its own right-hand scale. Target vs actual: the second value draws a target mark.' },
  scatter: { name: 'Scatter plot', axis: 'Type', types: ['Scatter', 'Bubble'], cols: [L('label', 'Label', { opt: 1 }), N('x', 'X'), N('y', 'Y'), N('size', 'Size', { opt: 1 })],
    rows: [['', 40, 12], ['', 70, 22], ['', 95, 18], ['', 120, 31], ['', 150, 27], ['', 180, 39], ['', 210, 33], ['', 240, 45], ['', 280, 48], ['', 320, 52]], hint: 'Fill Size to draw bubbles (Type switches to Bubble).' },
  waterfall: { name: 'Waterfall', axis: 'Type', types: ['Vertical'], cols: [L('label', 'Label'), N('value', 'Value or change')], series: 'Total, Increase, Decrease', endLabel: 1,
    rows: [['Q3', 120], ['Price', 30], ['Volume', 22], ['Costs', -28], ['FX', -8]], hint: 'First row is the starting total; the rest are changes (use minus for a drop). The closing total is added for you.' },
  gauge: { name: 'Gauge', axis: 'Type', types: ['Arc', 'Meter'], cols: [L('label', 'Label'), N('value', 'Value'), N('max', 'Max', { opt: 1 })], maxRows: 1,
    rows: [['Capacity used', 72, 100]], hint: 'One value. Max defaults to 100.' },
  bullet: { name: 'Bullet chart', axis: 'Type', types: ['Horizontal'], cols: [L('label', 'Label'), N('value', 'Actual'), N('target', 'Target'), N('good', 'Good from', { opt: 1 }), N('max', 'Max', { opt: 1 })], series: 'Actual, Target, Good range',
    rows: [['Store A', 78, 92, 68, 100], ['Store B', 59, 92, 68, 100], ['Store C', 91, 92, 68, 100]], hint: 'Max defaults to the largest number in the row. Good from shades the good range.' },
  calendar: { name: 'Calendar heatmap', axis: 'Type', types: ['Year', 'Month'], cols: [L('label', 'Day'), N('value', 'Count')],
    rows: [['1', 2], ['2', 0], ['3', 5], ['4', 3], ['5', 8], ['6', 1], ['7', 4], ['8', 6], ['9', 2], ['10', 7], ['11', 9], ['12', 3], ['13', 0], ['14', 5]], hint: 'One row per day, in order. Days you leave out stay empty.' },
  treemap: { name: 'Treemap', axis: 'Type', types: ['Flat'], cols: [L('label', 'Label'), N('value', 'Value')],
    rows: [['Staff', 38], ['Rent', 22], ['Supplies', 14], ['Marketing', 12], ['Utilities', 8], ['Other', 6]], hint: 'One tile per row. Tile size follows the value; labels show the share.' },
  radar: { name: 'Radar', axis: 'Type', types: ['Single', 'Compare'], cols: [L('label', 'Axis'), N('value', 'Score'), N('b', 'Compare', { opt: 1 })], series: 'This branch, Average', scale: 1,
    rows: [['Speed', 4.5, 3.8], ['Price', 3.6, 3.9], ['Staff', 4.2, 3.7], ['Clean', 4.8, 4.1], ['Booking', 4.4, 3.5], ['Follow-up', 3.9, 3.2]], hint: '3 to 10 axes. Scale max defaults to the next round number.' },
  box: { name: 'Box plot', axis: 'Type', types: ['Vertical'], cols: [L('label', 'Group'), N('min', 'Min'), N('q1', 'Q1'), N('med', 'Median'), N('q3', 'Q3'), N('max', 'Max')],
    rows: [['KL', 12, 28, 35, 44, 62], ['PJ', 8, 20, 26, 32, 50], ['Ipoh', 18, 36, 44, 56, 78], ['JB', 6, 16, 22, 28, 38]], hint: 'Five numbers per group: min ≤ Q1 ≤ median ≤ Q3 ≤ max.' },
  sankey: { name: 'Sankey', axis: 'Type', types: ['Flow'], cols: [L('from', 'From'), L('to', 'To'), N('value', 'Value')],
    rows: [['Chat', 'Completed', 70], ['Chat', 'No-show', 10], ['Chat', 'Cancelled', 10], ['Social', 'Completed', 45], ['Social', 'No-show', 10], ['Social', 'Cancelled', 5], ['Walk-in', 'Completed', 40], ['Walk-in', 'Cancelled', 18]], hint: 'One flow per row. Sources sit on the left, destinations on the right.' },
  gantt: { name: 'Gantt', axis: 'Type', types: ['Weeks', 'Days'], cols: [L('label', 'Task'), N('start', 'Start'), N('len', 'Length')], today: 1,
    rows: [['Design', 1, 2], ['Permits', 2, 3], ['Build', 4, 4], ['Equipment', 6, 2], ['Hiring', 5, 3], ['Launch', 8, 1]], hint: 'Start is the week (or day) number from 1. Length is how many weeks (or days) it runs.' },
  candle: { name: 'Candlestick', axis: 'Type', types: ['Candlestick', 'OHLC'], cols: [L('label', 'Date'), N('open', 'Open'), N('high', 'High'), N('low', 'Low'), N('close', 'Close')],
    rows: [['2 Nov', 102, 108, 99, 106], ['3 Nov', 106, 111, 104, 109], ['4 Nov', 109, 110, 101, 103], ['5 Nov', 103, 107, 100, 105], ['6 Nov', 105, 113, 104, 112], ['9 Nov', 112, 115, 107, 108], ['10 Nov', 108, 112, 106, 111], ['11 Nov', 111, 118, 110, 117]], hint: 'High must be the largest number and Low the smallest.' }
}

// ---------- helpers
const kids = (n) => ('children' in n ? n.children : [])
const named = (root, name) => root.findAll(n => n.name === name)
const one = (root, name) => root.findOne(n => n.name === name)
const textsIn = (root) => root.findAll(n => n.type === 'TEXT')
async function loadFonts(root) {
  const seen = new Set()
  for (const t of textsIn(root)) for (const s of t.getStyledTextSegments(['fontName'])) { const k = s.fontName.family + s.fontName.style; if (!seen.has(k)) { seen.add(k); await figma.loadFontAsync(s.fontName) } }
}
function setT(t, s) { if (t && t.type === 'TEXT') t.characters = String(s) }
function niceStep(raw) { if (raw <= 0) return 1; const e = Math.pow(10, Math.floor(Math.log10(raw))); const f = raw / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e }
function niceMax(v, ticks) { ticks = ticks || 4; return niceStep(Math.max(v, 1e-9) / ticks) * ticks }
function fmtRaw(P, v) { return fmtMaker(Object.assign({}, P, { unit: P.unit === '%' ? '' : P.unit }))(v) }
function pctT(v) { return (Math.round(v * 10) / 10).toString().replace(/\.0$/, '') + '%' }
function fmtMaker(P) {
  const dec = P.rows.some(r => Object.values(r).some(v => typeof v === 'number' && Math.round(v) !== v)) ? 1 : 0
  const u = (P.unit || '').trim(), glue = u.length > 1 && /[a-z]/i.test(u) ? ' ' : ''
  return (v) => { const s = Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); return !u ? s : P.unitPos === 'before' ? u + glue + s : s + glue + u }
}
function detachAll(frame) {
  for (let pass = 0; pass < 6; pass++) {
    const list = frame.findAll(n => n.type === 'INSTANCE' && !(n.mainComponent && /^icon\//.test(n.mainComponent.name)))
    if (!list.length) break
    for (const i of list) { try { if (!i.removed && i.type === 'INSTANCE') i.detachInstance() } catch (e) {} }
  }
}
function paintKey(n) { return JSON.stringify(n.fills) }
function palette(nodes) { const out = [], seen = new Set(); for (const n of nodes) { const k = paintKey(n); if (!seen.has(k)) { seen.add(k); out.push(n.fills) } } return out }
function geom(plot) {
  const grid = kids(plot).filter(n => n.name === 'grid' && n.width > n.height)
  if (grid.length >= 2) return { top: Math.min(...grid.map(g => g.y)), base: Math.max(...grid.map(g => g.y)), left: Math.min(...grid.map(g => g.x)), right: Math.max(...grid.map(g => g.x + g.width)), grid }
  return { top: 0, base: plot.height, left: 0, right: plot.width, grid: [] }
}
// remove every child of plot that matches pred, keep one detached prototype (clone)
function takeProto(parent, pred) {
  const list = kids(parent).filter(pred)
  if (!list.length) return null
  const proto = list[0].clone(); proto.visible = false
  const idx = parent.children.indexOf(list[0])
  for (const n of list) n.remove()
  return { proto, idx: Math.min(idx, parent.children.length) }
}
function put(parent, P, at) { const c = P.proto.clone(); c.visible = true; parent.insertChild(Math.min(at == null ? P.idx : at, parent.children.length), c); return c }
function done(...protos) { for (const p of protos) if (p && p.proto && !p.proto.removed) p.proto.remove() }
function absX(n) { return n.absoluteTransform[0][2] }
function absY(n) { return n.absoluteTransform[1][2] }
function header(frame, P, summary) {
  const h = one(frame, 'header') || one(frame, 'head')
  if (!h) return
  const tt = h.findOne(n => n.type === 'TEXT' && n.name === 'title'); if (tt && P.title) setT(tt, P.title)
  const meta = h.findOne(n => n.type === 'TEXT' && n.name === 'meta'); if (meta && P.subtitle) setT(meta, P.subtitle)
  const val = h.findOne(n => n.type === 'TEXT' && n.name === 'value'); if (val && summary != null) setT(val, summary)
}
function xAxis(frame, plot, centers, labels) {
  const ax = one(frame, 'x-axis'); if (!ax || !labels.length) return
  const ts = kids(ax).filter(n => n.type === 'TEXT'); if (!ts.length) return
  const proto = ts[0]
  ax.layoutMode = 'NONE'
  for (const t of ts.slice(1)) t.remove()
  const every = Math.max(1, Math.ceil(labels.length / 8))
  const off = absX(plot) - absX(ax)
  let first = true
  labels.forEach((lab, i) => {
    if (i % every && i !== labels.length - 1) return
    const t = first ? proto : proto.clone(); if (!first) ax.appendChild(t); first = false
    t.textAutoResize = 'WIDTH_AND_HEIGHT'; setT(t, lab)
    t.x = Math.round(Math.max(0, Math.min(ax.width - t.width, off + centers[i] - t.width / 2))); t.y = 0
  })
}
function yLabels(plot, g, max, fmt) {
  for (const t of kids(plot).filter(n => n.type === 'TEXT' && n.name === 'label')) {
    const cy = t.y + t.height / 2; setT(t, fmt(Math.max(0, Math.round(((g.base - cy) / (g.base - g.top)) * max))))
  }
}
function seriesNames(P, n, fallback) { const s = (P.series || fallback || '').split(',').map(x => x.trim()).filter(Boolean); while (s.length < n) s.push('Series ' + (s.length + 1)); return s }
// legend: items are frames named item (after detach) holding a swatch and a text
function legend(frame, names, fills) {
  const lg = one(frame, 'legend'); if (!lg) return
  const items = kids(lg).filter(n => n.name === 'item')
  if (!items.length) return
  while (items.length < names.length) { const c = items[items.length - 1].clone(); lg.appendChild(c); items.push(c) }
  items.forEach((it, i) => {
    it.visible = i < names.length; if (i >= names.length) return
    const tx = it.findAll(n => n.type === 'TEXT'); setT(tx[0], names[i])
    const sw = it.findOne(n => n.type !== 'TEXT' && n.type !== 'FRAME' && 'fills' in n)
    if (sw && fills && fills[i]) sw.fills = fills[i]
  })
}
function path(pts) { return pts.map((q, i) => (i ? 'L ' : 'M ') + q.x.toFixed(2) + ' ' + q.y.toFixed(2)).join(' ') }
function setPath(v, d, filled) { v.x = 0; v.y = 0; v.vectorPaths = [{ windingRule: filled ? 'NONZERO' : 'NONE', data: d }] }
function evenX(n, left, right, pad) { pad = pad == null ? 0 : pad; return Array.from({ length: n }, (_, i) => n > 1 ? left + pad + (i * (right - left - 2 * pad)) / (n - 1) : (left + right) / 2) }
function valueLabel(plot, frame, text, cx, y) {
  const ax = one(frame, 'x-axis'); const src = (ax && ax.findOne(n => n.type === 'TEXT')) || plot.findOne(n => n.type === 'TEXT' && n.name === 'label') || textsIn(frame)[0]; if (!src) return
  const t = src.clone(); t.name = 'bar-value'; plot.appendChild(t); t.textAutoResize = 'WIDTH_AND_HEIGHT'; setT(t, text)
  t.x = Math.round(cx - t.width / 2); t.y = Math.round(y - t.height - 2)
}
function shares(rows) { const tot = rows.reduce((s, r) => s + (r.value || 0), 0); return rows.map(r => r.pct != null ? r.pct : tot > 0 ? (r.value / tot) * 100 : 0) }
function showText(P, v, s, fmt) { return P.show === 'percent' ? pctT(s) : P.show === 'both' ? fmt(v) + ' · ' + pctT(s) : fmt(v) }

// ---------- chart drawers
const DRAW = {}
//@ bar
DRAW.bar = (frame, P, fmt) => {
  if (P.type === 'Horizontal') {
    const list = one(frame, 'bars'); const rows = kids(list).filter(n => n.name === 'row')
    while (rows.length > P.rows.length && rows.length > 1) rows.pop().remove()
    while (rows.length < P.rows.length) { const c = rows[rows.length - 1].clone(); list.appendChild(c); rows.push(c) }
    const max = Math.max(...P.rows.map(r => r.value), 1), sh = shares(P.rows)
    rows.forEach((row, i) => {
      const r = P.rows[i]; setT(one(row, 'lbl').findOne(n => n.type === 'TEXT'), r.label)
      const vt = kids(row).find(n => n.type === 'TEXT'); if (vt) { vt.visible = P.show !== 'none'; setT(vt, showText(P, r.value, sh[i], fmt)) }
      const tr = one(row, 'track'), f = one(tr, 'fill'); f.resize(Math.max(1, tr.width * Math.min(1, r.value / max)), f.height)
    })
    header(frame, P, fmt(P.rows.reduce((s, r) => s + r.value, 0))); return
  }
  bars(frame, P, fmt, false)
}
//@ histogram
DRAW.histogram = (frame, P, fmt) => bars(frame, P, fmt, true)
//@ bar,histogram
function bars(frame, P, fmt, touch) {
  const plot = one(frame, 'plot'), g = geom(plot)
  const all = kids(plot).filter(n => n.name === 'bar')
  const pal = palette(all); const counts = new Map(); all.forEach(b => counts.set(paintKey(b), (counts.get(paintKey(b)) || 0) + 1))
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]); const base = JSON.parse(sorted[0][0]), hi = sorted.length > 1 ? JSON.parse(sorted[sorted.length - 1][0]) : null
  const w0 = all[0].width
  const B = takeProto(plot, n => n.name === 'bar')
  for (const o of named(plot, 'bar-value')) o.remove()
  const n = P.rows.length, max = niceMax(Math.max(...P.rows.map(r => r.value), 1), Math.max(1, g.grid.length - 1)), slot = (g.right - g.left) / n
  const w = touch ? Math.max(2, slot - 2) : Math.min(w0, slot * 0.6)
  const maxI = P.rows.reduce((m, r, i, a) => (r.value > a[m].value ? i : m), 0), sh = shares(P.rows), cx = []
  P.rows.forEach((r, i) => {
    const b = put(plot, B), h = Math.max(1, (r.value / max) * (g.base - g.top))
    b.resize(w, h); b.x = Math.round(g.left + i * slot + (slot - w) / 2); b.y = Math.round(g.base - h)
    b.fills = !touch && hi && i === maxI ? hi : base; cx.push(b.x + w / 2)
    if (P.show && P.show !== 'none') valueLabel(plot, frame, showText(P, r.value, sh[i], fmt), b.x + w / 2, b.y)
  })
  done(B); yLabels(plot, g, max, fmt); xAxis(frame, plot, cx, P.rows.map(r => r.label))
  header(frame, P, fmt(P.rows.reduce((s, r) => s + r.value, 0)))
}
//@ line,area
function lines(frame, P, fmt, area) {
  const plot = one(frame, 'plot'), g = geom(plot)
  const vecs = kids(plot).filter(n => n.type === 'VECTOR')
  const filled = vecs.filter(v => Array.isArray(v.fills) && v.fills.length), stroked = vecs.filter(v => !(Array.isArray(v.fills) && v.fills.length))
  const two = P.rows.some(r => r.b != null)
  const A = P.rows.map(r => r.value), Bv = P.rows.map(r => r.b || 0)
  const top = area && two ? A.map((v, i) => v + Bv[i]) : A
  const max = niceMax(Math.max(...top, ...(two ? Bv : []), 1), Math.max(1, g.grid.length - 1))
  const xs = evenX(P.rows.length, g.left, g.right, area ? 0 : 4)
  const Y = (v) => g.base - (Math.min(v, max) / max) * (g.base - g.top)
  const ptsA = xs.map((x, i) => ({ x, y: Y(top[i]) })), ptsB = xs.map((x, i) => ({ x, y: Y(area ? A[i] : Bv[i]) }))
  const closeD = (pts, base) => path(pts) + ' L ' + pts[pts.length - 1].x.toFixed(2) + ' ' + base.toFixed(2) + ' L ' + pts[0].x.toFixed(2) + ' ' + base.toFixed(2) + ' Z'
  if (area) {
    if (filled[0]) setPath(filled[0], closeD(ptsA, g.base), true); if (stroked[0]) setPath(stroked[0], path(ptsA))
    if (filled[1]) { filled[1].visible = two; if (two) setPath(filled[1], closeD(ptsB, g.base), true) }
    if (stroked[1]) { stroked[1].visible = two; if (two) setPath(stroked[1], path(ptsB)) }
  } else {
    if (stroked[0]) setPath(stroked[0], path(ptsA))
    if (stroked[1]) { stroked[1].visible = two; if (two) setPath(stroked[1], path(ptsB)) }
    if (filled[0]) setPath(filled[0], closeD(ptsA, g.base), true)
  }
  const dot = kids(plot).find(n => n.type === 'ELLIPSE'); if (dot) { const q = ptsA[ptsA.length - 1]; dot.x = Math.round(q.x - dot.width / 2); dot.y = Math.round(q.y - dot.height / 2) }
  yLabels(plot, g, max, fmt); xAxis(frame, plot, xs, P.rows.map(r => r.label))
  const d = one(frame, 'delta'); if (d) { const a = A[0], b = A[A.length - 1], ch = a > 0 ? Math.round(((b - a) / a) * 100) : 0; d.visible = ch >= 0; setT(d.findOne(n => n.type === 'TEXT'), '+' + ch + '%') }
  legend(frame, seriesNames(P, two ? 2 : 1).slice(0, two ? 2 : 1))
  header(frame, P, fmt(A[A.length - 1]))
}
//@ line
DRAW.line = (f, P, fmt) => lines(f, P, fmt, false)
//@ area
DRAW.area = (f, P, fmt) => lines(f, P, fmt, true)
//@ spark
DRAW.spark = (frame, P) => {
  const v = frame.findOne(n => n.type === 'VECTOR'), box = { l: v.x, r: v.x + v.width, t: v.y, b: v.y + v.height }
  const vals = P.rows.map(r => r.value), lo = Math.min(...vals), hi = Math.max(...vals)
  const pts = vals.map((x, i) => ({ x: box.l + (vals.length > 1 ? (i * (box.r - box.l)) / (vals.length - 1) : 0), y: box.b - (hi > lo ? (x - lo) / (hi - lo) : 0.5) * (box.b - box.t) }))
  setPath(v, path(pts)); const dot = frame.findOne(n => n.type === 'ELLIPSE'); if (dot) { const q = pts[pts.length - 1]; dot.x = Math.round(q.x - dot.width / 2); dot.y = Math.round(q.y - dot.height / 2) }
}
//@ donut
DRAW.donut = (frame, P, fmt) => {
  const donut = one(frame, 'donut'); const arcs = kids(donut).filter(n => n.type === 'ELLIPSE').sort((a, b) => a.arcData.startingAngle - b.arcData.startingAngle)
  const pal = arcs.map(a => a.fills), inner = arcs[0].arcData.innerRadius
  let rows = P.rows.slice()
  if (rows.length > pal.length) { const rest = rows.slice(pal.length - 1); rows = rows.slice(0, pal.length - 1).concat([{ label: 'Other', value: rest.reduce((s, r) => s + r.value, 0) }]) }
  if (P.pctOnly) { const sum = rows.reduce((s, r) => s + r.value, 0); if (sum < 99.95) rows.push({ label: 'Remaining', value: 100 - sum, pct: 100 - sum, rest: 1 }) }
  const A = takeProto(donut, n => n.type === 'ELLIPSE')
  const tot = rows.reduce((s, r) => s + r.value, 0) || 1, sh = shares(rows)
  const restFill = (f) => f.map(p => p.type === 'SOLID' ? Object.assign({}, p, { opacity: 0.2 }) : p)
  let a = -Math.PI / 2
  rows.forEach((r, i) => { const e = put(donut, A); e.name = r.label; e.fills = r.rest ? restFill(pal[0]) : pal[i % pal.length]; const sw = (2 * Math.PI * r.value) / tot; e.arcData = { startingAngle: a, endingAngle: a + Math.max(sw, 0.001), innerRadius: inner }; a += sw })
  done(A)
  const lg = one(frame, 'legend')
  if (lg) {
    const items = kids(lg).filter(n => n.name === 'item')
    while (items.length < rows.length) { const c = items[items.length - 1].clone(); lg.appendChild(c); items.push(c) }
    items.forEach((it, i) => { it.visible = i < rows.length; if (i >= rows.length) return; const t = it.findAll(n => n.type === 'TEXT'); setT(t[0], rows[i].label); setT(t[1], P.pctRows ? (P.show === 'both' && rows[i].raw != null ? fmtRaw(P, rows[i].raw) + ' · ' + pctT(sh[i]) : pctT(sh[i])) : P.pctOnly ? pctT(sh[i]) : P.show === 'value' ? fmt(rows[i].value) : P.show === 'both' ? fmt(rows[i].value) + ' · ' + pctT(sh[i]) : pctT(sh[i])); const s = it.findOne(n => n.type !== 'TEXT' && n.type !== 'FRAME'); if (s) { s.fills = rows[i].rest ? pal[0] : pal[i % pal.length]; s.opacity = rows[i].rest ? 0.2 : 1 } })
  }
  const c = donut.findOne(n => n.type === 'TEXT' && n.name === 'center'); if (c) setT(c, pctT(sh[0]))
  header(frame, P, P.pctOnly ? pctT(rows.filter(r => !r.rest).reduce((s, r) => s + r.value, 0)) : P.pctRows ? pctT(100) : fmt(tot))
}
//@ funnel
DRAW.funnel = (frame, P, fmt) => {
  const list = one(frame, 'Steps') || one(frame, 'steps'); const steps = kids(list).filter(n => n.name === 'step')
  const proto = steps[Math.min(1, steps.length - 1)]
  while (steps.length > P.rows.length && steps.length > 1) { const i = steps.length > 2 ? steps.length - 2 : steps.length - 1; steps[i].remove(); steps.splice(i, 1) }
  while (steps.length < P.rows.length) { const c = proto.clone(); list.insertChild(list.children.indexOf(steps[steps.length - 1]), c); steps.splice(steps.length - 1, 0, c) }
  const first = Math.max(P.rows[0].value, 1)
  steps.forEach((s, i) => {
    const r = P.rows[i], t = s.findAll(n => n.type === 'TEXT'); setT(t[0], r.label); setT(t[1], fmt(r.value))
    const own = r.pct != null ? r.pct : (r.value / first) * 100; if (t[2]) { t[2].visible = i > 0; setT(t[2], pctT(own)) }
    const tr = one(s, 'track'), b = one(s, 'bar'); b.resize(Math.max(4, (tr ? tr.width : b.width) * Math.min(1, r.value / first)), b.height)
  })
  header(frame, P, pctT((P.rows[P.rows.length - 1].value / first) * 100))
}
//@ heatmap,calendar
function levels(frame) { const lg = one(frame, 'legend'); const sw = lg ? kids(lg).filter(n => n.type !== 'TEXT') : []; return sw.map(s => s.fills) }
//@ heatmap,calendar
function level(v, max, n) { return v <= 0 ? 0 : Math.min(n - 1, Math.max(1, Math.ceil((v / max) * (n - 1)))) }
//@ heatmap
DRAW.heatmap = (frame, P) => {
  const grid = one(frame, 'grid'); const days = kids(grid).filter(n => n.name === 'day')
  while (days.length > P.rows.length && days.length > 1) days.pop().remove()
  while (days.length < P.rows.length) { const c = days[days.length - 1].clone(); grid.appendChild(c); days.push(c) }
  const lv = levels(frame), vals = P.rows.map(r => String(r.vals || '').split(/[,\s]+/).filter(Boolean).map(Number)), max = Math.max(1, ...vals.flat().filter(isFinite))
  let best = { v: -1, i: 0, j: 0 }
  days.forEach((d, i) => { setT(d.findOne(n => n.type === 'TEXT'), P.rows[i].label); const cells = kids(d).filter(n => n.name === 'cell').sort((a, b) => a.x - b.x); cells.forEach((c, j) => { const v = vals[i][j]; if (isFinite(v) && v > best.v) best = { v, i, j }; c.fills = lv[level(isFinite(v) ? v : 0, max, lv.length)] }) })
  const hrs = one(grid, 'hours'); const ht = hrs ? hrs.findAll(n => n.type === 'TEXT').sort((a, b) => a.absoluteTransform[0][2] - b.absoluteTransform[0][2]) : []
  header(frame, P, P.rows[best.i].label + (ht[best.j] ? ' ' + ht[best.j].characters : ''))
}
//@ stacked
DRAW.stacked = (frame, P, fmt) => {
  const plot = one(frame, 'plot'), g = geom(plot), all = kids(plot).filter(n => n.name === 'bar')
  const firstX = Math.min(...all.map(b => b.x)); const pal = all.filter(b => Math.abs(b.x - firstX) < 1).sort((a, b) => P.type === 'Grouped' ? a.x - b.x : b.y - a.y).map(b => b.fills)
  const lgPal = (() => { const lg = one(frame, 'legend'); return lg ? kids(lg).filter(n => n.name === 'item').map(it => (it.findOne(n => n.type !== 'TEXT' && n.type !== 'FRAME') || {}).fills).filter(Boolean) : [] })()
  const colors = lgPal.length >= 2 ? lgPal : pal
  const keys = ['a', 'b', 'c'].filter(k => P.rows.some(r => r[k] != null)), w0 = all[0].width
  const B = takeProto(plot, n => n.name === 'bar')
  const tot = P.rows.map(r => keys.reduce((s, k) => s + (r[k] || 0), 0))
  const max = P.type === '100%' ? 100 : niceMax(P.type === 'Grouped' ? Math.max(...P.rows.flatMap(r => keys.map(k => r[k] || 0)), 1) : Math.max(...tot, 1))
  const n = P.rows.length, slot = (g.right - g.left) / n, H = g.base - g.top, cx = []
  P.rows.forEach((r, i) => {
    const x0 = g.left + i * slot
    if (P.type === 'Grouped') { const bw = Math.min(16, (slot * 0.7) / keys.length); keys.forEach((k, j) => { const b = put(plot, B), h = Math.max(1, ((r[k] || 0) / max) * H); b.resize(bw, h); b.x = Math.round(x0 + (slot - bw * keys.length - 2 * (keys.length - 1)) / 2 + j * (bw + 2)); b.y = Math.round(g.base - h); b.fills = colors[j % colors.length] }); cx.push(x0 + slot / 2); return }
    const bw = Math.min(w0, slot * 0.6); let y = g.base
    keys.forEach((k, j) => { const v = P.type === '100%' ? (tot[i] ? ((r[k] || 0) / tot[i]) * 100 : 0) : r[k] || 0; if (!v) return; const h = Math.max(1, (v / max) * H); const b = put(plot, B); b.resize(bw, Math.max(1, h - 1)); b.x = Math.round(x0 + (slot - bw) / 2); b.y = Math.round(y - h); b.fills = colors[j % colors.length]; y -= h })
    cx.push(x0 + slot / 2)
  })
  done(B); yLabels(plot, g, max, P.type === '100%' ? (v) => v + '%' : fmt); xAxis(frame, plot, cx, P.rows.map(r => r.label)); legend(frame, seriesNames(P, keys.length).slice(0, keys.length), colors)
  header(frame, P, null)
}
//@ combo
DRAW.combo = (frame, P, fmt) => {
  const plot = one(frame, 'plot'), g = geom(plot), all = kids(plot).filter(n => n.name === 'bar')
  const tall = all.filter(b => b.height > 6), marks = all.filter(b => b.height <= 6), w0 = tall[0].width
  const B = takeProto(plot, n => n.name === 'bar' && n.height > 6), M = marks.length ? takeProto(plot, n => n.name === 'bar' && n.height <= 6) : null
  const line = kids(plot).find(n => n.type === 'VECTOR')
  const H = g.base - g.top, n = P.rows.length, slot = (g.right - g.left) / n, w = Math.min(w0, slot * 0.6), cx = []
  const target = P.type === 'Target vs actual'
  const maxA = niceMax(Math.max(...P.rows.map(r => r.value), ...(target ? P.rows.map(r => r.b || 0) : []), 1)), maxB = niceMax(Math.max(...P.rows.map(r => r.b || 0), 1))
  const pts = []
  P.rows.forEach((r, i) => {
    const b = put(plot, B), h = Math.max(1, (r.value / maxA) * H); b.resize(w, h); b.x = Math.round(g.left + i * slot + (slot - w) / 2); b.y = Math.round(g.base - h); cx.push(b.x + w / 2)
    if (target && M && r.b != null) { const m = put(plot, M); m.resize(w + 16, M.proto.height); m.x = Math.round(b.x - 8); m.y = Math.round(g.base - (r.b / maxA) * H - M.proto.height / 2) }
    if (!target) pts.push({ x: b.x + w / 2, y: g.base - ((r.b || 0) / maxB) * H })
  })
  if (line) { line.visible = !target; if (!target) setPath(line, path(pts)) }
  done(B, M); xAxis(frame, plot, cx, P.rows.map(r => r.label)); legend(frame, seriesNames(P, 2).slice(0, 2)); header(frame, P, null)
}
//@ scatter
DRAW.scatter = (frame, P) => {
  const plot = one(frame, 'plot'), g = geom(plot), D = takeProto(plot, n => n.name === 'point')
  const bubble = P.type === 'Bubble', mx = niceMax(Math.max(...P.rows.map(r => r.x), 1)), my = niceMax(Math.max(...P.rows.map(r => r.y), 1)), ms = Math.max(...P.rows.map(r => r.size || 0), 1)
  P.rows.forEach(r => { const e = put(plot, D), d = bubble && r.size != null ? 10 + 38 * Math.sqrt(r.size / ms) : D.proto.width; e.resize(d, d); e.x = Math.round(g.left + (r.x / mx) * (g.right - g.left) - d / 2); e.y = Math.round(g.base - (r.y / my) * (g.base - g.top) - d / 2); if (r.label) e.name = 'point · ' + r.label })
  done(D); const fmt = fmtMaker(P); const ticks = [0, 1, 2, 3, 4].map(k => (mx * k) / 4)
  xAxis(frame, plot, ticks.map(v => g.left + (v / mx) * (g.right - g.left)), ticks.map(v => fmt(v)))
  header(frame, P, null)
}
//@ waterfall
DRAW.waterfall = (frame, P, fmt) => {
  const plot = one(frame, 'plot'), g = geom(plot), all = kids(plot).filter(n => n.name === 'bar')
  const lg = one(frame, 'legend'); const lp = lg ? kids(lg).filter(n => n.name === 'item').map(it => (it.findOne(n => n.type !== 'TEXT' && n.type !== 'FRAME') || {}).fills) : []
  const [cTot, cUp, cDown] = lp.length >= 3 ? lp : [all[0].fills, all[1].fills, all[all.length - 2].fills]
  const B = takeProto(plot, n => n.name === 'bar'), w0 = B.proto.width
  const items = []; let run = 0
  P.rows.forEach((r, i) => { if (i === 0) { items.push({ label: r.label, from: 0, to: r.value, c: cTot }); run = r.value } else { items.push({ label: r.label, from: run, to: run + r.value, c: r.value >= 0 ? cUp : cDown }); run += r.value } })
  items.push({ label: P.endLabel || 'Total', from: 0, to: run, c: cTot })
  const max = niceMax(Math.max(...items.map(t => Math.max(t.from, t.to)), 1)), H = g.base - g.top, slot = (g.right - g.left) / items.length, w = Math.min(w0, slot * 0.6), cx = []
  const Y = v => g.base - (Math.max(0, v) / max) * H
  items.forEach((t, i) => { const b = put(plot, B), y1 = Y(Math.max(t.from, t.to)), y2 = Y(Math.min(t.from, t.to)); b.resize(w, Math.max(1, y2 - y1)); b.x = Math.round(g.left + i * slot + (slot - w) / 2); b.y = Math.round(y1); b.fills = t.c; cx.push(b.x + w / 2) })
  done(B); xAxis(frame, plot, cx, items.map(t => t.label)); legend(frame, seriesNames(P, 3, SPECS.waterfall.series).slice(0, 3), [cTot, cUp, cDown]); header(frame, P, fmt(run))
}
//@ gauge
DRAW.gauge = (frame, P, fmt) => {
  const r = P.rows[0], max = r.max || 100, f = Math.max(0, Math.min(1, r.value / max))
  const arcs = frame.findAll(n => n.type === 'ELLIPSE' && n.arcData && n.arcData.innerRadius > 0)
  if (arcs.length >= 2) { const tr = arcs.reduce((m, x) => (x.arcData.endingAngle - x.arcData.startingAngle > m.arcData.endingAngle - m.arcData.startingAngle ? x : m)); const v = arcs.find(x => x !== tr); const s = tr.arcData.startingAngle, span = tr.arcData.endingAngle - s; v.arcData = { startingAngle: s, endingAngle: s + Math.max(0.02, span * f), innerRadius: v.arcData.innerRadius } }
  const track = one(frame, 'track'); if (track) { const bar = kids(track).find(n => n.name === 'bar'); if (bar) bar.resize(Math.max(1, track.width * f), bar.height) }
  const pctText = frame.findAll(n => n.type === 'TEXT').find(t => /%/.test(t.characters))
  if (pctText) setT(pctText, P.type === 'Meter' ? Math.round(f * 100) + '% ' + (r.label ? r.label.toLowerCase() : 'used') : Math.round(f * 100) + '%')
  const sc = one(frame, 'scale'); if (sc && P.type === 'Meter') { const t = kids(sc).filter(n => n.type === 'TEXT' && n !== pctText); if (t.length >= 3) { setT(t[0], fmt(0)); setT(t[1], fmt(max / 2)); setT(t[t.length - 1], fmt(max)) } }
  header(frame, Object.assign({}, P, { subtitle: P.subtitle || r.label }), null)
}
//@ bullet
DRAW.bullet = (frame, P) => {
  const plot = one(frame, 'plot'); const bars0 = kids(plot).filter(n => n.name === 'bar'), labels0 = kids(plot).filter(n => n.type === 'TEXT')
  const first = bars0.slice(0, 4); const rowH = labels0.length > 1 ? labels0[1].y - labels0[0].y : 30
  const [rng, good, act, tgt] = first.map(b => ({ x: b.x, y: b.y, w: b.width, h: b.height, fills: b.fills, node: b }))
  const labY = labels0[0].y
  const protos = first.map(b => b.clone()), tProto = labels0[0].clone()
  for (const n of [...bars0, ...labels0]) n.remove()
  const x0 = rng.x, W = rng.w
  P.rows.forEach((r, i) => {
    const max = r.max || Math.max(r.value, r.target, r.good || 0, 1), y = i * rowH
    const t = tProto.clone(); plot.appendChild(t); setT(t, r.label); t.y = y + labY
    const mk = (k, x, yy, w, h) => { const b = protos[k].clone(); plot.appendChild(b); b.x = Math.round(x); b.y = Math.round(yy); b.resize(Math.max(1, w), h); return b }
    mk(0, x0, y + rng.y, W, rng.h)
    if (r.good != null) mk(1, x0 + (r.good / max) * W, y + good.y, W - (r.good / max) * W, good.h); else mk(1, x0, y + good.y, W * 0.68, good.h)
    mk(2, x0, y + act.y, (Math.min(r.value, max) / max) * W, act.h)
    mk(3, x0 + (Math.min(r.target, max) / max) * W - tgt.w / 2, y + tgt.y, tgt.w, tgt.h)
  })
  protos.forEach(p => p.remove()); tProto.remove()
  plot.resize(plot.width, Math.max(rowH, P.rows.length * rowH))
  header(frame, P, null)
}
//@ calendar
DRAW.calendar = (frame, P) => {
  const plot = one(frame, 'plot'); const cells = kids(plot).filter(n => n.name === 'bar').sort((a, b) => (a.x - b.x) || (a.y - b.y))
  const lv = levels(frame), max = Math.max(1, ...P.rows.map(r => r.value))
  cells.forEach((c, i) => { const r = P.rows[i]; c.fills = lv[r ? level(r.value, max, lv.length) : 0]; if (r) c.name = 'bar' })
  header(frame, P, null)
}
//@ treemap
function squarify(items, x, y, w, h) {
  const out = []; let rest = items.slice()
  while (rest.length) {
    const short = Math.min(w, h), total = rest.reduce((s, t) => s + t.a, 0); let row = [], best = Infinity
    for (const t of rest) { const trial = row.concat([t]), s = trial.reduce((q, z) => q + z.a, 0), mx = Math.max(...trial.map(z => z.a)), mn = Math.min(...trial.map(z => z.a)); const worst = Math.max((short * short * mx) / (s * s), (s * s) / (short * short * mn)); if (worst > best) break; best = worst; row = trial }
    const s = row.reduce((q, z) => q + z.a, 0), thick = s / short; let off = 0
    for (const t of row) { const len = t.a / thick; if (w >= h) out.push(Object.assign({}, t, { x, y: y + off, w: thick, h: len })); else out.push(Object.assign({}, t, { x: x + off, y, w: len, h: thick })); off += len }
    if (w >= h) { x += thick; w -= thick } else { y += thick; h -= thick }
    rest = rest.slice(row.length); void total
  }
  return out
}
//@ treemap
DRAW.treemap = (frame, P) => {
  const plot = one(frame, 'plot'), rects = kids(plot).filter(n => n.name === 'bar'), texts = kids(plot).filter(n => n.type === 'TEXT')
  const pairs = rects.map((r, i) => ({ fill: r.fills, text: texts[i] ? texts[i].fills : null }))
  const R = takeProto(plot, n => n.name === 'bar'), T = takeProto(plot, n => n.type === 'TEXT')
  const W = plot.width, H = plot.height, tot = P.rows.reduce((s, r) => s + r.value, 0) || 1, gap = 2
  const items = P.rows.map((r, i) => ({ r, i, a: (r.value / tot) * W * H })).sort((a, b) => b.a - a.a)
  for (const t of squarify(items, 0, 0, W, H)) {
    const b = put(plot, R, plot.children.length), pr = pairs[t.i % pairs.length]; b.x = Math.round(t.x); b.y = Math.round(t.y); b.resize(Math.max(1, Math.round(t.w) - gap), Math.max(1, Math.round(t.h) - gap)); b.fills = pr.fill; b.name = 'bar'
    if (t.w > 40 && t.h > 26) { const x = put(plot, T, plot.children.length); x.textAutoResize = 'WIDTH_AND_HEIGHT'; setT(x, t.r.label + ' ' + pctT((t.r.value / tot) * 100)); if (x.width > b.width - 16) setT(x, t.r.label); if (x.width > b.width - 16) setT(x, pctT((t.r.value / tot) * 100)); if (x.width > b.width - 12) x.remove(); else { if (pr.text) x.fills = pr.text; x.x = b.x + 10; x.y = b.y + 8; x.name = t.r.label } }
  }
  done(R, T); header(frame, P, null)
}
//@ radar
DRAW.radar = (frame, P) => {
  const plot = one(frame, 'plot'), vecs = kids(plot).filter(n => n.type === 'VECTOR'), labs = kids(plot).filter(n => n.type === 'TEXT')
  const isFilled = v => Array.isArray(v.fills) && v.fills.length > 0
  const unfilled = vecs.filter(v => !isFilled(v)), rings = unfilled.slice(0, 3), dataLines = unfilled.slice(3), dataFills = vecs.filter(isFilled)
  const big = rings.reduce((m, v) => (v.width > m.width ? v : m), rings[0]), cx = big.x + big.width / 2, cy = big.y + big.height / 2, R = big.height / 2
  const n = P.rows.length, ang = i => -Math.PI / 2 + (i * 2 * Math.PI) / n, pt = (i, r) => ({ x: cx + r * Math.cos(ang(i)), y: cy + r * Math.sin(ang(i)) })
  const poly = rr => path(rr.map((r, i) => pt(i, r))) + ' Z'
  const max = P.scale || niceStep(Math.max(...P.rows.map(r => Math.max(r.value, r.b || 0)), 1))
  rings.forEach((v, k) => setPath(v, poly(Array(n).fill((R * (k + 1)) / rings.length))))
  const two = P.rows.some(r => r.b != null)
  const sA = P.rows.map(r => (Math.min(r.value, max) / max) * R), sB = P.rows.map(r => (Math.min(r.b || 0, max) / max) * R)
  ;[sA, sB].forEach((s, k) => { const f = dataFills[k], l = dataLines[k]; const on = k === 0 || two; if (f) { f.visible = on; if (on) setPath(f, poly(s), true) } if (l) { l.visible = on; if (on) setPath(l, poly(s)) } })
  const T = labs[0]; for (const t of labs.slice(1)) t.remove()
  P.rows.forEach((r, i) => { const t = i ? T.clone() : T; if (i) plot.appendChild(t); t.textAutoResize = 'WIDTH_AND_HEIGHT'; setT(t, r.label); t.name = r.label; const q = pt(i, R + 14); t.x = Math.round(q.x - t.width / 2); t.y = Math.round(q.y - t.height / 2) })
  legend(frame, seriesNames(P, two ? 2 : 1).slice(0, two ? 2 : 1)); header(frame, P, null)
}
//@ box
DRAW.box = (frame, P) => {
  const plot = one(frame, 'plot'), g = { top: 0, base: plot.height - 24 }
  const W = takeProto(plot, n => n.type === 'VECTOR'), F = takeProto(plot, n => n.name === 'bar fill'), O = takeProto(plot, n => n.name === 'bar' && n.height > 4), M = takeProto(plot, n => n.name === 'bar'), T = takeProto(plot, n => n.type === 'TEXT')
  const max = niceMax(Math.max(...P.rows.map(r => r.max), 1)), H = g.base - g.top, Y = v => g.base - (v / max) * H
  const n = P.rows.length, slot = plot.width / n, bw = Math.min(40, slot * 0.5)
  P.rows.forEach((r, i) => {
    const cx = i * slot + slot / 2, x = Math.round(cx - bw / 2)
    const w = put(plot, W, plot.children.length); setPath(w, 'M ' + cx.toFixed(2) + ' ' + Y(r.max).toFixed(2) + ' L ' + cx.toFixed(2) + ' ' + Y(r.min).toFixed(2))
    const f = put(plot, F, plot.children.length); f.x = x; f.y = Math.round(Y(r.q3)); f.resize(bw, Math.max(1, Y(r.q1) - Y(r.q3)))
    const o = put(plot, O, plot.children.length); o.x = x; o.y = f.y; o.resize(bw, f.height)
    const m = put(plot, M, plot.children.length); m.x = x; m.y = Math.round(Y(r.med) - 1); m.resize(bw, 2)
    const t = put(plot, T, plot.children.length); t.textAutoResize = 'WIDTH_AND_HEIGHT'; setT(t, r.label); t.x = Math.round(cx - t.width / 2); t.y = g.base + 6; t.name = r.label
  })
  done(W, F, O, M, T); header(frame, P, null)
}
//@ sankey
DRAW.sankey = (frame, P) => {
  const plot = one(frame, 'plot'), W = plot.width, H = plot.height, nodes = kids(plot).filter(n => n.name === 'bar'), ribbons = kids(plot).filter(n => n.type === 'VECTOR'), texts = kids(plot).filter(n => n.type === 'TEXT')
  const rPal = palette(ribbons), nPal = palette(nodes)
  const Rb = takeProto(plot, n => n.type === 'VECTOR'), Nd = takeProto(plot, n => n.name === 'bar'), Tx = takeProto(plot, n => n.type === 'TEXT')
  const src = [...new Set(P.rows.map(r => r.from))], dst = [...new Set(P.rows.map(r => r.to))], gap = 6
  const tot = P.rows.reduce((s, r) => s + r.value, 0) || 1
  const layout = (names, key) => { const k = (H - gap * (names.length - 1)) / tot; let y = 0; const m = {}; names.forEach(nm => { const v = P.rows.filter(r => r[key] === nm).reduce((s, r) => s + r.value, 0); m[nm] = { y, h: v * k, used: 0 }; y += v * k + gap }); return { m, k } }
  const L = layout(src, 'from'), Rr = layout(dst, 'to'), nw = Nd.proto.width
  P.rows.forEach(r => {
    const a = L.m[r.from], b = Rr.m[r.to], h = r.value * L.k, y1 = a.y + a.used, y2 = b.y + b.used; a.used += h; b.used += h
    const x1 = nw, x2 = W - nw, mx = (x1 + x2) / 2, v = put(plot, Rb, 0)
    setPath(v, `M ${x1} ${y1} C ${mx} ${y1} ${mx} ${y2} ${x2} ${y2} L ${x2} ${y2 + h} C ${mx} ${y2 + h} ${mx} ${y1 + h} ${x1} ${y1 + h} Z`, true)
    v.fills = rPal[src.indexOf(r.from) % rPal.length]; v.name = r.from + ' → ' + r.to
  })
  const node = (nm, m, x, right, i) => { const b = put(plot, Nd, plot.children.length); b.x = x; b.y = Math.round(m.y); b.resize(nw, Math.max(1, m.h)); b.fills = nPal[i % nPal.length]; const t = put(plot, Tx, plot.children.length); t.textAutoResize = 'WIDTH_AND_HEIGHT'; setT(t, nm); t.name = nm; t.y = Math.round(m.y + 2); t.x = right ? Math.round(x - 6 - t.width) : x + nw + 6 }
  src.forEach((nm, i) => node(nm, L.m[nm], 0, false, i)); dst.forEach((nm, i) => node(nm, Rr.m[nm], W - nw, true, i))
  done(Rb, Nd, Tx); header(frame, P, null)
}
//@ gantt
DRAW.gantt = (frame, P) => {
  const plot = one(frame, 'plot'), all = kids(plot), lines0 = all.filter(n => n.name === 'bar' && n.width <= 1.5 && n.height > 100), today0 = all.filter(n => n.name === 'bar' && n.width > 1.5 && n.width <= 3 && n.height > 100)
  const bars0 = all.filter(n => n.name === 'bar' && n.height <= 24 && n.width > 3), texts = all.filter(n => n.type === 'TEXT')
  const colStart = lines0.length ? Math.min(...lines0.map(l => l.x)) : 120, headT = texts.filter(t => t.y < 10), rowT = texts.filter(t => t.y >= 10).sort((a, b) => a.y - b.y)
  const rowH = rowT.length > 1 ? rowT[1].y - rowT[0].y : 29, barDy = bars0.length && rowT.length ? bars0.sort((a, b) => a.y - b.y)[0].y - rowT[0].y : -3
  const lineP = lines0[0].clone(), headP = headT[0].clone(), rowP = rowT[0].clone(), barP = bars0[0].clone(), todayP = today0[0] ? today0[0].clone() : null
  const y0 = rowT.length ? rowT[0].y : 27
  for (const n of [...all]) n.remove()
  const unit = P.type === 'Days' ? 'D' : 'W', cols = Math.max(4, Math.min(24, Math.ceil(Math.max(...P.rows.map(r => r.start + r.len - 1))))), colW = (plot.width - colStart) / cols
  const H = y0 + P.rows.length * rowH
  plot.resize(plot.width, Math.max(plot.height, H))
  for (let k = 0; k < cols; k++) { const l = lineP.clone(); plot.appendChild(l); l.x = Math.round(colStart + k * colW); l.y = 0; l.resize(1, H); const t = headP.clone(); plot.appendChild(t); setT(t, unit + (k + 1)); t.x = l.x + 4; t.y = 0; t.name = unit + (k + 1) }
  P.rows.forEach((r, i) => { const t = rowP.clone(); plot.appendChild(t); setT(t, r.label); t.name = r.label; t.x = 0; t.y = y0 + i * rowH; const b = barP.clone(); plot.appendChild(b); b.x = Math.round(colStart + (r.start - 1) * colW); b.y = Math.round(t.y + barDy); b.resize(Math.max(4, r.len * colW - 2), barP.height) })
  if (todayP && P.today) { const tl = todayP.clone(); plot.appendChild(tl); tl.x = Math.round(colStart + (P.today - 1) * colW); tl.y = 18; tl.resize(tl.width, H - 18) }
  ;[lineP, headP, rowP, barP, todayP].forEach(p => p && p.remove())
  header(frame, P, null)
}
//@ candle
DRAW.candle = (frame, P, fmt) => {
  const plot = one(frame, 'plot'), lg = one(frame, 'legend')
  const lp = lg ? kids(lg).filter(n => n.name === 'item').map(it => (it.findOne(n => n.type === 'ELLIPSE') || {}).fills) : []
  const W = takeProto(plot, n => n.type === 'VECTOR'), Bd = takeProto(plot, n => n.name === 'bar')
  const ohlc = P.type === 'OHLC', lo = Math.min(...P.rows.map(r => r.low)), hi = Math.max(...P.rows.map(r => r.high)), pad = (hi - lo) * 0.08 || 1
  const min = lo - pad, max = hi + pad, H = plot.height, Y = v => H - ((v - min) / (max - min)) * H
  const n = P.rows.length, slot = plot.width / n, bw = Math.max(3, Math.min(14, slot * 0.5)), cx = []
  P.rows.forEach((r, i) => {
    const x = i * slot + slot / 2, up = r.close >= r.open, col = lp[up ? 0 : 1]; cx.push(x)
    const w = put(plot, W, plot.children.length); setPath(w, `M ${x.toFixed(2)} ${Y(r.high).toFixed(2)} L ${x.toFixed(2)} ${Y(r.low).toFixed(2)}`); if (col) w.strokes = col.map(p => Object.assign({}, p))
    if (ohlc) { const o = put(plot, W, plot.children.length); setPath(o, `M ${(x - bw / 2).toFixed(2)} ${Y(r.open).toFixed(2)} L ${x.toFixed(2)} ${Y(r.open).toFixed(2)} M ${x.toFixed(2)} ${Y(r.close).toFixed(2)} L ${(x + bw / 2).toFixed(2)} ${Y(r.close).toFixed(2)}`); if (col) o.strokes = col.map(p => Object.assign({}, p)) }
    else if (Bd) { const b = put(plot, Bd, plot.children.length); b.x = Math.round(x - bw / 2); b.y = Math.round(Y(Math.max(r.open, r.close))); b.resize(Math.round(bw), Math.max(1, Math.abs(Y(r.open) - Y(r.close)))); if (col) b.fills = col }
  })
  done(W, Bd); xAxis(frame, plot, cx, P.rows.map(r => r.label)); header(frame, P, fmt(P.rows[P.rows.length - 1].close))
}

//@ ALL
// ---------- insert / update
function variantName(chart, P) {
  const s = SPECS[chart]
  if (chart === 'spark') { const v = P.rows.map(r => r.value); return 'Trend=' + (v[v.length - 1] >= v[0] ? 'Up' : 'Down') }
  let type = P.type || s.types[0]
  if (chart === 'line' || chart === 'radar') type = P.rows.some(r => r.b != null) ? (chart === 'line' ? 'Compare' : 'Compare') : 'Single'
  if (chart === 'area') type = P.rows.some(r => r.b != null) ? 'Stacked' : 'Single'
  if (chart === 'scatter') type = P.rows.some(r => r.size != null) ? 'Bubble' : 'Scatter'
  P.type = type
  return s.axis + '=' + type + (s.noViewport ? '' : ', Viewport=' + (P.viewport || 'Desktop')) + (s.sizes ? ', Size=' + (P.size || s.sizes[0]) : '')
}
async function build(chart, P) {
  const s = SPECS[chart]
  let set
  try { set = await figma.importComponentSetByKeyAsync(KEYS[chart]) } catch (e) { throw new Error('Could not load ' + s.name + ' from DS · 02 Core Components. Turn the library on in Assets, then try again.') }
  const want = variantName(chart, P)
  const parts = want.split(', '), same = (c) => { const p = c.name.split(', '); return parts.every(x => p.includes(x)) }
  const loose = (c) => { const p = c.name.split(', '); return parts.filter(x => !/^Size=/.test(x)).every(x => p.includes(x)) && (!/Size=/.test(c.name) || p.includes('Size=Full')) }
  const comp = set.children.find(same) || set.children.find(loose) || set.children.find(c => c.name.split(', ')[0] === want.split(', ')[0]) || set.defaultVariant
  const frame = comp.createInstance().detachInstance()
  frame.name = s.name + (P.title ? ' · ' + P.title : '')
  return frame
}
async function apply(chart, frame, P) {
  detachAll(frame); await loadFonts(frame)
  if (SPECS[chart].cols.some(c => c.alt) && P.rows.some(r => r.pct != null)) {
    // % on any row: every row can carry its own %. On a donut, rows with only a value share what is left of 100
    // by their values, and when the % rows add up to less than 100 the rest is an empty Remaining slice.
    // On bars and funnels a row without a value uses its % as the value.
    const rows = P.rows.map(r => Object.assign({}, r))
    if (chart === 'donut') {
      const fixed = rows.filter(r => r.pct != null), free = rows.filter(r => r.pct == null)
      const left = Math.max(0, 100 - fixed.reduce((s, r) => s + r.pct, 0)), freeSum = free.reduce((s, r) => s + (r.value || 0), 0)
      free.forEach(r => { r.pct = freeSum > 0 ? (r.value / freeSum) * left : 0 })
      rows.forEach(r => { r.raw = r.value; r.value = r.pct })
      P = Object.assign({}, P, { pctOnly: free.length ? 0 : 1, pctRows: 1, rows })
    } else {
      rows.forEach(r => { if (r.value == null) r.value = r.pct })
      P = Object.assign({}, P, { pctOnly: P.rows.every(r => r.value == null) ? 1 : 0, rows })
    }
    if (!P.unit && (P.pctOnly || chart === 'donut')) P.unit = '%', P.unitPos = 'after'
  }
  const fmt = fmtMaker(P)
  DRAW[chart](frame, P, fmt)
  if (frame.layoutMode === 'VERTICAL') frame.primaryAxisSizingMode = 'AUTO'
  else if (frame.layoutMode === 'HORIZONTAL') frame.counterAxisSizingMode = 'AUTO'
}
