"use strict";
// One DS · Chart Data
// Inserts a One chart or progress component with your own data, or updates a chart this plugin made.
// Instance layers cannot be moved or resized, so the plugin inserts the library component, detaches it
// and applies the data to the named layers (bar, label, series, arcs, track, fill). Colours, text styles
// and token bindings come from the library component and are kept.
const PANEL_WIDTH = 320;
const PLUGIN_KEY = 'oneChart';
// Must match relaunchButtons[].command in manifest.json. The account-library build uses the plugin id.
const RELAUNCH = 'open';
const SETS = {
    'bar-v': { key: '213ea7f8d3a11d71862e3a9f7b564ba0518c2734', variant: v => 'Orientation=Vertical, Viewport=' + v, name: 'Bar chart' },
    'bar-h': { key: '213ea7f8d3a11d71862e3a9f7b564ba0518c2734', variant: v => 'Orientation=Horizontal, Viewport=' + v, name: 'Bar chart (horizontal)' },
    histogram: { key: '58f533bf99ab24a20962901c8eaa688985615b09', variant: v => 'Type=Count, Viewport=' + v, name: 'Histogram' },
    funnel: { key: '85c50f333ffb0125a7f9235a30f99a7f69ed2091', variant: v => 'Type=Horizontal, Viewport=' + v, name: 'Funnel' },
    line: { key: '34eb44fcfa6ac49073538ffce74d4b857cdce463', variant: v => 'Series=Single, Viewport=' + v, name: 'Line chart' },
    area: { key: '6d4e8364f6e006ea65d864f44cf363de76269454', variant: v => 'Type=Single, Viewport=' + v, name: 'Area chart' },
    spark: { key: '531527da3d808bc611a8e13d9bc7b099d316a5b7', variant: () => 'Trend=Up', name: 'Sparkline' },
    donut: { key: 'abfa2b686a1d1cbe260a0a3645e0f2fea6e59eac', variant: v => 'Type=Donut, Viewport=' + v, name: 'Donut' },
    gauge: { key: '791eca365342b8176ba6983fa73ff0f17a25d315', variant: v => 'Type=Arc, Viewport=' + v, single: true, name: 'Gauge' },
    pbar: { key: 'a98a5f63ae5279173deae8e1d55c1a13ed711152', variant: () => 'Value=50', single: true, name: 'Progress bar' },
    pring: { key: 'ec7b11f32e3ec95273e455e483fb81bf90161643', variant: () => 'Value=50', single: true, name: 'Progress ring' },
};
figma.showUI(__html__, { width: PANEL_WIDTH, height: 520, themeColors: true });
figma.root.setRelaunchData({ [RELAUNCH]: 'Insert a One chart with your data' });
function post(type, extra = {}) { figma.ui.postMessage(Object.assign({ type }, extra)); }
function selectionState() {
    const sel = figma.currentPage.selection;
    const node = sel.length === 1 ? sel[0] : null;
    const own = node && node.type === 'FRAME' ? node.getPluginData(PLUGIN_KEY) : '';
    post('selection', { updatable: !!own, chart: own ? JSON.parse(own).chart : null });
}
figma.on('selectionchange', selectionState);
selectionState();
// ---------- helpers
const byName = (root, name) => root.findAll(n => n.name === name);
function texts(root, name) { return root.findAll(n => n.type === 'TEXT' && n.name === name); }
async function loadFonts(root) {
    const seen = new Set();
    for (const t of root.findAll(n => n.type === 'TEXT')) {
        for (const seg of t.getStyledTextSegments(['fontName'])) {
            const k = seg.fontName.family + '/' + seg.fontName.style;
            if (!seen.has(k)) {
                seen.add(k);
                await figma.loadFontAsync(seg.fontName);
            }
        }
    }
}
function setText(t, s) { if (t)
    t.characters = s; }
function niceStep(raw) {
    if (raw <= 0)
        return 1;
    const e = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / e;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e;
}
function makeFmt(p) {
    const decimals = p.rows.some(r => Math.round(r.value) !== r.value) ? 1 : 0;
    return (v) => p.prefix + v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + p.suffix;
}
function pct(v, total) { return total > 0 ? Math.round((v / total) * 100) + '%' : '0%'; }
function header(frame, p, summary) {
    var _a;
    setText(texts(frame, 'title')[0], p.title || ((_a = texts(frame, 'title')[0]) === null || _a === void 0 ? void 0 : _a.characters) || '');
    const value = texts(frame, 'value')[0];
    if (value)
        setText(value, summary);
    const meta = texts(frame, 'meta')[0];
    if (meta && p.subtitle)
        setText(meta, p.subtitle);
}
// match child count to n by cloning the last or removing extras
function fitCount(items, n) {
    const out = items.slice();
    while (out.length > n && out.length > 1) {
        const x = out.pop();
        x.remove();
    }
    while (out.length < n) {
        const last = out[out.length - 1];
        const c = last.clone();
        const parent = last.parent;
        parent.insertChild(parent.children.indexOf(last) + 1, c);
        out.push(c);
    }
    return out;
}
function setYAxis(plot, max, baseline, top, fmt) {
    for (const t of texts(plot, 'label')) {
        const cy = t.y + t.height / 2;
        const v = Math.max(0, ((baseline - cy) / (baseline - top)) * max);
        setText(t, fmt(Math.round(v)));
    }
}
function placeXLabels(frame, plot, centers, labels) {
    const axis = byName(frame, 'x-axis')[0];
    if (!axis)
        return;
    let items = axis.children.filter(n => n.type === 'TEXT');
    const k = Math.min(items.length >= 2 ? items.length : labels.length, labels.length);
    items = fitCount(items, Math.max(1, centers.length <= 8 ? centers.length : k));
    axis.layoutMode = 'NONE';
    const step = items.length > 1 ? (centers.length - 1) / (items.length - 1) : 0;
    items.forEach((t, j) => {
        var _a;
        const idx = items.length === centers.length ? j : Math.round(j * step);
        t.textAutoResize = 'WIDTH_AND_HEIGHT';
        setText(t, (_a = labels[idx]) !== null && _a !== void 0 ? _a : '');
        // keep the first and last labels inside the chart so the frame does not clip them
        t.x = Math.round(Math.max(0, Math.min(axis.width - t.width, plot.x - axis.x + centers[idx] - t.width / 2)));
        t.y = 0;
    });
}
// ---------- apply per family
function applyBarsV(frame, p, fmt) {
    const plot = byName(frame, 'plot')[0];
    const grid = byName(plot, 'grid');
    let bars = byName(plot, 'bar').sort((a, b) => a.x - b.x);
    const baseline = Math.max(...grid.map(g => g.y), ...bars.map(b => b.y + b.height));
    const top = Math.min(...grid.map(g => g.y));
    const ticks = Math.max(1, grid.length - 1);
    const maxV = p.mode === 'Percent' ? 100 : Math.max(...p.rows.map(r => r.value), 1);
    const max = p.mode === 'Percent' ? 100 : niceStep(maxV / ticks) * ticks;
    const fills = bars.map(b => JSON.stringify(b.fills));
    const counts = new Map();
    fills.forEach(f => counts.set(f, (counts.get(f) || 0) + 1));
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const base = JSON.parse(sorted[0][0]);
    const highlight = sorted.length > 1 ? JSON.parse(sorted[sorted.length - 1][0]) : null;
    const first = bars[0].x, last = bars[bars.length - 1].x, w0 = bars[0].width;
    const span = last - first;
    bars = fitCount(bars, p.rows.length);
    const n = bars.length;
    const step = n > 1 ? span / (n - 1) : 0;
    const w = n > 1 ? Math.min(w0, step * 0.7) : w0;
    const maxIdx = p.rows.reduce((m, r, i, a) => (r.value > a[m].value ? i : m), 0);
    const centers = [];
    bars.forEach((b, i) => {
        const h = Math.max(1, ((p.rows[i].value) / max) * (baseline - top));
        b.resize(w, h);
        b.x = Math.round(n > 1 ? first + i * step + (w0 - w) / 2 : first + (span - w) / 2);
        b.y = Math.round(baseline - h);
        b.fills = highlight && i === maxIdx ? highlight : base;
        centers.push(b.x + w / 2);
    });
    setYAxis(plot, max, baseline, top, v => fmt(v));
    placeXLabels(frame, plot, centers, p.rows.map(r => r.label));
    header(frame, p, fmt(p.rows.reduce((s, r) => s + r.value, 0)));
}
function applyBarsH(frame, p, fmt) {
    const list = byName(frame, 'bars')[0];
    const rows = fitCount(list.children.filter(n => n.name === 'row'), p.rows.length);
    const max = p.mode === 'Percent' ? 100 : Math.max(...p.rows.map(r => r.value), 1);
    rows.forEach((row, i) => {
        const r = p.rows[i];
        setText(texts(row, 'label').find(t => t.parent && t.parent.name === 'lbl'), r.label);
        setText(row.children.filter(n => n.type === 'TEXT')[0], fmt(r.value));
        const track = byName(row, 'track')[0], fill = byName(row, 'fill')[0];
        fill.resize(Math.max(1, track.width * Math.min(1, r.value / max)), fill.height);
    });
    header(frame, p, fmt(p.rows.reduce((s, r) => s + r.value, 0)));
}
function applyFunnel(frame, p, fmt) {
    const list = byName(frame, 'steps')[0];
    let steps = list.children.filter(n => n.name === 'step');
    // The last step carries the highlight colour, so add and remove steps in the middle.
    const proto = steps[Math.min(1, steps.length - 1)];
    while (steps.length > p.rows.length && steps.length > 1) {
        const i = steps.length > 2 ? steps.length - 2 : steps.length - 1;
        steps[i].remove();
        steps.splice(i, 1);
    }
    while (steps.length < p.rows.length) {
        const c = proto.clone();
        const lastStep = steps[steps.length - 1];
        list.insertChild(list.children.indexOf(lastStep), c);
        steps.splice(steps.length - 1, 0, c);
    }
    const first = Math.max(p.rows[0].value, 1);
    const maxW = Math.max(...steps.map(s => byName(s, 'bar')[0].width), list.width);
    steps.forEach((s, i) => {
        const r = p.rows[i];
        const head = texts(s, 'label');
        setText(head[0], r.label);
        setText(head[1], fmt(r.value));
        if (head[2]) {
            head[2].visible = i > 0;
            setText(head[2], pct(r.value, first));
        }
        const bar = byName(s, 'bar')[0];
        bar.resize(Math.max(4, maxW * Math.min(1, r.value / first)), bar.height);
    });
    header(frame, p, pct(p.rows[p.rows.length - 1].value, first));
}
function points(p, left, right, top, baseline, max) {
    const n = p.rows.length;
    return p.rows.map((r, i) => ({ x: n > 1 ? left + (i * (right - left)) / (n - 1) : (left + right) / 2, y: baseline - (Math.min(r.value, max) / max) * (baseline - top) }));
}
function pathData(pts, close) {
    let d = pts.map((q, i) => (i ? 'L ' : 'M ') + q.x.toFixed(2) + ' ' + q.y.toFixed(2)).join(' ');
    if (close != null)
        d += ' L ' + pts[pts.length - 1].x.toFixed(2) + ' ' + close.toFixed(2) + ' L ' + pts[0].x.toFixed(2) + ' ' + close.toFixed(2) + ' Z';
    return d;
}
function applyLine(frame, p, fmt, kind) {
    const plot = byName(frame, 'plot')[0];
    const grid = byName(plot, 'grid');
    const vectors = plot.findAll(n => n.type === 'VECTOR');
    const baseline = Math.max(...grid.map(g => g.y)), top = Math.min(...grid.map(g => g.y));
    const left = Math.min(...vectors.map(v => v.x)), right = Math.max(...vectors.map(v => v.x + v.width));
    const ticks = Math.max(1, grid.length - 1);
    const max = p.mode === 'Percent' ? 100 : niceStep(Math.max(...p.rows.map(r => r.value), 1) / ticks) * ticks;
    const pts = points(p, left, right, top, baseline, max);
    for (const v of vectors) {
        const filled = Array.isArray(v.fills) && v.fills.length > 0;
        v.x = 0;
        v.y = 0;
        v.vectorPaths = [{ windingRule: filled ? 'NONZERO' : 'NONE', data: pathData(pts, filled ? baseline : undefined) }];
    }
    const dot = plot.findAll(n => n.type === 'ELLIPSE')[0];
    if (dot) {
        const q = pts[pts.length - 1];
        dot.x = Math.round(q.x - dot.width / 2);
        dot.y = Math.round(q.y - dot.height / 2);
    }
    if (kind === 'line')
        setYAxis(plot, max, baseline, top, v => fmt(v));
    // Change badge: first to last value. The badge shows a rise, so hide it when the series falls.
    const delta = byName(frame, 'delta')[0];
    if (delta) {
        const a = p.rows[0].value, b = p.rows[p.rows.length - 1].value;
        const change = a > 0 ? Math.round(((b - a) / a) * 100) : 0;
        delta.visible = a > 0 && change >= 0;
        setText(texts(delta, 'label')[0], '+' + change + '%');
    }
    placeXLabels(frame, plot, pts.map(q => q.x), p.rows.map(r => r.label));
    header(frame, p, fmt(p.rows[p.rows.length - 1].value));
    // Without a subtitle, describe the range so the old sample range is not left behind.
    const meta = texts(frame, 'meta')[0];
    if (meta && !p.subtitle)
        setText(meta, p.rows[0].label + ' to ' + p.rows[p.rows.length - 1].label);
}
function applySpark(frame, p) {
    const v = frame.findAll(n => n.type === 'VECTOR')[0];
    const box = { left: v.x, right: v.x + v.width, top: v.y, bottom: v.y + v.height };
    const vals = p.rows.map(r => r.value);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    const pts = p.rows.map((r, i) => ({ x: box.left + (vals.length > 1 ? (i * (box.right - box.left)) / (vals.length - 1) : 0), y: box.bottom - (hi > lo ? ((r.value - lo) / (hi - lo)) : 0.5) * (box.bottom - box.top) }));
    v.x = 0;
    v.y = 0;
    v.vectorPaths = [{ windingRule: 'NONE', data: pathData(pts) }];
    const dot = frame.findAll(n => n.type === 'ELLIPSE')[0];
    if (dot) {
        const q = pts[pts.length - 1];
        dot.x = Math.round(q.x - dot.width / 2);
        dot.y = Math.round(q.y - dot.height / 2);
    }
}
function applyDonut(frame, p, fmt) {
    const donut = byName(frame, 'donut')[0];
    const arcs = donut.children.filter(n => n.type === 'ELLIPSE').sort((a, b) => a.arcData.startingAngle - b.arcData.startingAngle);
    const legend = byName(frame, 'legend')[0];
    let rows = p.rows.slice();
    if (rows.length > arcs.length) {
        const rest = rows.slice(arcs.length - 1);
        rows = rows.slice(0, arcs.length - 1).concat([{ label: 'Other', value: rest.reduce((s, r) => s + r.value, 0) }]);
    }
    const total = rows.reduce((s, r) => s + r.value, 0) || 1;
    const gap = 0.04, inner = arcs[0].arcData.innerRadius;
    let a = -Math.PI / 2;
    arcs.forEach((arc, i) => {
        if (i >= rows.length) {
            arc.visible = false;
            return;
        }
        arc.visible = true;
        arc.name = rows[i].label;
        const sweep = (2 * Math.PI * rows[i].value) / total;
        arc.arcData = { startingAngle: a + gap / 2, endingAngle: a + Math.max(sweep - gap / 2, gap), innerRadius: inner };
        a += sweep;
    });
    if (legend) {
        const items = legend.children.filter(n => n.name === 'item');
        items.forEach((it, i) => {
            it.visible = i < rows.length;
            if (i < rows.length) {
                const t = texts(it, 'label');
                setText(t[0], rows[i].label);
                setText(t[1], p.mode === 'Percent' ? fmt(rows[i].value) : pct(rows[i].value, total));
            }
        });
    }
    setText(texts(donut, 'center')[0], pct(rows[0].value, total));
    header(frame, p, fmt(total));
}
function single(p) { var _a, _b, _c, _d; const v = (_b = (_a = p.rows[0]) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : 0; return Math.max(0, Math.min(1, p.mode === 'Percent' ? v / 100 : v / Math.max((_d = (_c = p.rows[1]) === null || _c === void 0 ? void 0 : _c.value) !== null && _d !== void 0 ? _d : 100, 1))); }
function applyGauge(frame, p) {
    const arcs = frame.findAll(n => n.type === 'ELLIPSE');
    const track = arcs.reduce((m, x) => (x.arcData.endingAngle > m.arcData.endingAngle ? x : m), arcs[0]);
    const val = arcs.find(x => x !== track);
    const f = single(p);
    if (val)
        val.arcData = { startingAngle: Math.PI, endingAngle: Math.PI + Math.max(0.02, Math.PI * f), innerRadius: val.arcData.innerRadius };
    const label = frame.findAll(n => n.type === 'TEXT').find(t => /%$/.test(t.characters));
    setText(label, Math.round(f * 100) + '%');
    header(frame, p, '');
}
function applyPbar(frame, p) {
    var _a;
    const f = single(p);
    const track = byName(frame, 'track')[0], fill = byName(frame, 'fill')[0];
    fill.resize(Math.max(0.01, track.width * f), fill.height);
    setText(texts(frame, 'value')[0], Math.round(f * 100) + '%');
    setText(texts(frame, 'label')[0], ((_a = p.rows[0]) === null || _a === void 0 ? void 0 : _a.label) || p.title || texts(frame, 'label')[0].characters);
}
function applyPring(frame, p) {
    const f = single(p);
    const prog = byName(frame, 'progress')[0];
    prog.arcData = { startingAngle: -Math.PI / 2, endingAngle: -Math.PI / 2 + Math.max(0.02, 2 * Math.PI * f), innerRadius: prog.arcData.innerRadius };
    setText(texts(frame, 'value')[0], Math.round(f * 100) + '%');
}
// ---------- validation and run
function validate(p) {
    if (!SETS[p.chart])
        return 'Choose a chart type.';
    if (!p.rows.length)
        return 'Add at least one row as "Label, value".';
    if (p.rows.some(r => !isFinite(r.value) || r.value < 0))
        return 'Values must be numbers of 0 or more.';
    if (p.rows.length > 24)
        return 'Use 24 rows or fewer.';
    if (p.mode === 'Percent' && p.rows.some(r => r.value > 100))
        return 'In Percent mode every value must be 100 or less.';
    if (['line', 'area', 'spark'].includes(p.chart) && p.rows.length < 2)
        return 'A line needs at least two rows.';
    return null;
}
async function apply(frame, p) {
    await loadFonts(frame);
    const fmt = makeFmt(p);
    switch (p.chart) {
        case 'bar-v':
        case 'histogram':
            applyBarsV(frame, p, fmt);
            break;
        case 'bar-h':
            applyBarsH(frame, p, fmt);
            break;
        case 'funnel':
            applyFunnel(frame, p, fmt);
            break;
        case 'line':
            applyLine(frame, p, fmt, 'line');
            break;
        case 'area':
            applyLine(frame, p, fmt, 'area');
            break;
        case 'spark':
            applySpark(frame, p);
            break;
        case 'donut':
            applyDonut(frame, p, fmt);
            break;
        case 'gauge':
            applyGauge(frame, p);
            break;
        case 'pbar':
            applyPbar(frame, p);
            break;
        case 'pring':
            applyPring(frame, p);
            break;
    }
    frame.setPluginData(PLUGIN_KEY, JSON.stringify({ chart: p.chart, v: 1 }));
    frame.setRelaunchData({ [RELAUNCH]: 'Change the data in this chart' });
}
async function insert(p) {
    const def = SETS[p.chart];
    let set;
    try {
        set = await figma.importComponentSetByKeyAsync(def.key);
    }
    catch (_e) {
        throw new Error('Could not load the One Core library. Enable DS · 02 Core Components in Assets, then try again.');
    }
    // Match only the properties this version of the set defines (older published versions have no Viewport).
    const want = def.variant(p.viewport).split(', ').map(pair => pair.split('='));
    const defined = Object.keys(set.componentPropertyDefinitions);
    const comp = set.children.find(c => want.every(([k, v]) => !defined.includes(k) || (c.variantProperties || {})[k] === v)) || set.defaultVariant;
    const vectorFills = comp.findAll(n => n.type === 'VECTOR').map(n => n.fills);
    const inst = comp.createInstance();
    const frame = inst.detachInstance();
    // Detaching can reset the paint opacity of a token-bound fill (the 24% area fill), so put the component's fills back.
    frame.findAll(n => n.type === 'VECTOR').forEach((n, i) => { const f = vectorFills[i]; if (f && f !== figma.mixed)
        n.fills = f; });
    frame.name = def.name + (p.title ? ' · ' + p.title : '');
    const sel = figma.currentPage.selection[0];
    if (sel && 'x' in sel) {
        frame.x = sel.x + sel.width + 40;
        frame.y = sel.y;
    }
    else {
        frame.x = Math.round(figma.viewport.center.x - frame.width / 2);
        frame.y = Math.round(figma.viewport.center.y - frame.height / 2);
    }
    figma.currentPage.appendChild(frame);
    await apply(frame, p);
    figma.currentPage.selection = [frame];
    return frame;
}
figma.ui.onmessage = async (m) => {
    if (m.type === 'resize') {
        figma.ui.resize(PANEL_WIDTH, Math.max(200, Math.min(900, Math.round(m.height))));
        return;
    }
    const p = m.payload;
    const err = validate(p);
    if (err) {
        post('status', { error: true, text: err });
        return;
    }
    try {
        if (m.type === 'insert') {
            const f = await insert(p);
            post('status', { text: 'Inserted ' + f.name + ' with ' + p.rows.length + ' rows.' });
        }
        else {
            const node = figma.currentPage.selection[0];
            if (!node || node.type !== 'FRAME' || !node.getPluginData(PLUGIN_KEY)) {
                post('status', { error: true, text: 'Select a chart this plugin inserted.' });
                return;
            }
            const made = JSON.parse(node.getPluginData(PLUGIN_KEY));
            if (made.chart !== p.chart) {
                post('status', { error: true, text: 'The selected chart is a ' + SETS[made.chart].name + '. Choose that type to update it.' });
                return;
            }
            await apply(node, p);
            post('status', { text: 'Updated ' + node.name + '.' });
        }
    }
    catch (e) {
        post('status', { error: true, text: e instanceof Error ? e.message : 'Something went wrong. Try again.' });
    }
    selectionState();
};
