const PANEL = 360, PKEY = 'oneChart'
figma.showUI(__html__, { width: PANEL, height: 640, themeColors: true })
const post = (type, extra) => figma.ui.postMessage(Object.assign({ type }, extra || {}))
function mine(n) { if (!n || n.type !== 'FRAME') return null; try { const d = JSON.parse(n.getPluginData(PKEY) || 'null'); return d && d.chart === CHART ? d : null } catch (e) { return null } }
function sel() { const s = figma.currentPage.selection; const d = s.length === 1 ? mine(s[0]) : null; post('selection', { updatable: !!d, saved: d ? d.payload : null }) }
figma.on('selectionchange', sel)
function check(P) {
  const s = SPECS[CHART]
  if (!P.rows.length) return 'Add at least one row.'
  const min = { line: 2, area: 2, spark: 2, radar: 3 }[CHART] || 1
  if (P.rows.length < min) return 'Add at least ' + min + ' rows.'
  if (s.maxRows && P.rows.length > s.maxRows) return 'This chart takes ' + s.maxRows + ' row.'
  if (s.cols.some(c => c.alt)) {
    const pctOnly = P.rows.filter(r => r.value == null && r.pct != null).length
    if (pctOnly && pctOnly !== P.rows.length) return 'Fill Value on every row, or only % on every row.'
    if (pctOnly && CHART === 'donut' && P.rows.reduce((t, r) => t + r.pct, 0) > 100.05) return 'The % rows add up to more than 100.'
  }
  for (let i = 0; i < P.rows.length; i++) {
    const r = P.rows[i], at = 'Row ' + (i + 1) + ': '
    for (const c of s.cols) { const v = r[c.k]; if (!c.opt && (v == null || v === '') && !(c.alt && r[c.alt] != null)) return at + c.l + (c.alt ? ' or % is needed.' : ' is needed.'); if (c.t === 'num' && v != null && !isFinite(v)) return at + c.l + ' must be a number.' }
    if (CHART !== 'waterfall' && s.cols.some(c => c.t === 'num' && r[c.k] != null && r[c.k] < 0)) return at + 'use numbers of 0 or more.'
    if (CHART === 'box' && !(r.min <= r.q1 && r.q1 <= r.med && r.med <= r.q3 && r.q3 <= r.max)) return at + 'keep Min ≤ Q1 ≤ Median ≤ Q3 ≤ Max.'
    if (CHART === 'candle' && !(r.high >= Math.max(r.open, r.close) && r.low <= Math.min(r.open, r.close))) return at + 'High must be the highest and Low the lowest.'
    if (CHART === 'gantt' && (r.start < 1 || r.len <= 0)) return at + 'Start from 1 and use a length above 0.'
    if (CHART === 'sankey' && r.from === r.to) return at + 'From and To must be different.'
    if (r.pct != null && (r.pct < 0 || r.pct > 100)) return at + '% must be between 0 and 100.'
  }
  return null
}
async function run(P, replace) {
  const frame = await build(CHART, P)
  if (replace) { const p = replace.parent; p.insertChild(p.children.indexOf(replace), frame); frame.x = replace.x; frame.y = replace.y }
  else {
    figma.currentPage.appendChild(frame)
    const s = figma.currentPage.selection[0]
    if (s && 'width' in s && s.parent && s.parent.type === 'PAGE') { frame.x = s.x + s.width + 40; frame.y = s.y } else { frame.x = Math.round(figma.viewport.center.x - frame.width / 2); frame.y = Math.round(figma.viewport.center.y - frame.height / 2) }
  }
  await apply(CHART, frame, P)
  frame.setPluginData(PKEY, JSON.stringify({ chart: CHART, payload: P }))
  try { if (figma.pluginId) frame.setRelaunchData({ [figma.pluginId]: 'Change the data in this chart' }) } catch (e) {}
  if (replace) replace.remove()
  figma.currentPage.selection = [frame]
  return frame
}
figma.ui.onmessage = async (m) => {
  if (m.type === 'ready') { post('spec', { spec: SPECS[CHART] }); sel(); return }
  if (m.type === 'resize') { figma.ui.resize(PANEL, Math.max(240, Math.min(900, Math.round(m.height)))); return }
  const P = m.payload, err = check(P)
  if (err) { post('status', { error: true, text: err }); return }
  try {
    if (m.type === 'insert') { const f = await run(P, null); post('status', { text: 'Generated ' + f.name + ' from ' + P.rows.length + ' rows.' }) }
    else {
      const n = figma.currentPage.selection[0]
      if (!mine(n)) { post('status', { error: true, text: 'Select a ' + SPECS[CHART].name + ' made with this plugin.' }); return }
      const f = await run(P, n); post('status', { text: 'Updated ' + f.name + '.' })
    }
  } catch (e) { post('status', { error: true, text: e && e.message ? e.message : 'Something went wrong. Try again.' }) }
  sel()
}
