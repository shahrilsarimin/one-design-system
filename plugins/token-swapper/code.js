"use strict";
// DS Token Swapper
// Scans the selection for raw (unbound) colours, corner radii, gaps and padding,
// then binds each to the closest semantic variable whose scope allows it.
// "Scan" only reads: it matches against variables the file already uses and imports nothing.
// "Bind" imports the library's semantic variables (Theme, Space, System) and changes layers;
// exact matches only unless the tolerance is raised. Component tokens are left alone:
// they are reserved for use inside components (specs/01, TOK-03).
const PANEL_WIDTH = 300;
const MAX_NODES = 4000;
figma.showUI(__html__, { width: PANEL_WIDTH, height: 320, themeColors: true });
figma.root.setRelaunchData({ open: 'Find raw values and bind design tokens' });
function dist(a, b) {
    // simple perceptual-ish weighting, 0..~441
    const dr = (a.r - b.r) * 255, dg = (a.g - b.g) * 255, db = (a.b - b.b) * 255;
    return Math.sqrt(0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db);
}
const SEMANTIC = /^(Theme|Space|System)$/;
// Variables already referenced in the selection (no import, so Scan has no side effects).
async function variablesInUse(nodes) {
    const ids = new Set();
    for (const n of nodes) {
        const bv = n.boundVariables || {};
        for (const v of Object.values(bv))
            for (const a of [].concat(v))
                if (a && typeof a === 'object' && 'id' in a)
                    ids.add(a.id);
        for (const prop of ['fills', 'strokes']) {
            const ps = prop in n ? n[prop] : null;
            if (Array.isArray(ps))
                for (const p of ps)
                    if (p.type === 'SOLID' && p.boundVariables && p.boundVariables.color)
                        ids.add(p.boundVariables.color.id);
        }
    }
    const out = [];
    for (const id of ids) {
        const v = await figma.variables.getVariableByIdAsync(id);
        if (v)
            out.push(v);
    }
    return out;
}
async function libraryVariables() {
    const out = [];
    let cols = [];
    try {
        cols = await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync();
    }
    catch (_e) {
        return out;
    }
    for (const c of cols) {
        if (!SEMANTIC.test(c.name))
            continue;
        const lib = await figma.teamLibrary.getVariablesInLibraryCollectionAsync(c.key);
        for (const lv of lib) {
            if (lv.resolvedType !== 'COLOR' && lv.resolvedType !== 'FLOAT')
                continue;
            try {
                out.push(await figma.variables.importVariableByKeyAsync(lv.key));
            }
            catch (_e) { /* skip variables that cannot be imported */ }
        }
    }
    return out;
}
async function candidates(nodes, importLibrary) {
    const vars = [...(importLibrary ? await libraryVariables() : []), ...(await variablesInUse(nodes)), ...(await figma.variables.getLocalVariablesAsync())];
    const seen = new Set(), out = [];
    for (const v of vars) {
        if (seen.has(v.id) || !v.scopes || v.scopes.length === 0)
            continue; // hidden primitives have no scopes
        const coll = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
        if (coll && /Component/.test(coll.name))
            continue;
        seen.add(v.id);
        out.push({ variable: v, scopes: v.scopes });
    }
    return out;
}
function allows(scopes, wanted) {
    return scopes.includes('ALL_SCOPES') || wanted.some(s => scopes.includes(s));
}
// Resolve each candidate in the node's own variable modes (Light, Dark, High contrast…).
function valueFor(c, node) {
    try {
        return c.variable.resolveForConsumer(node).value;
    }
    catch (_e) {
        return null;
    }
}
function bestColor(cands, node, rgb, wanted, tol) {
    let best = [], bestD = Infinity;
    for (const c of cands) {
        if (c.variable.resolvedType !== 'COLOR' || !allows(c.scopes, wanted))
            continue;
        const v = valueFor(c, node);
        if (!v || typeof v !== 'object' || !('r' in v))
            continue;
        const d = dist(v, rgb);
        if (d < bestD - 0.001) {
            bestD = d;
            best = [c];
        }
        else if (Math.abs(d - bestD) <= 0.001)
            best.push(c);
    }
    if (!best.length || bestD > tol)
        return { c: null, ambiguous: false };
    // prefer a variable scoped exactly for this property over a broad one
    const exact = best.filter(c => !c.scopes.includes('ALL_SCOPES') && wanted.every(w => c.scopes.includes(w)));
    const pool = exact.length ? exact : best;
    return { c: pool[0], ambiguous: pool.length > 1 };
}
// The token family each field should use: gaps in a vertical stack use space/stack/*, in a row space/inline/*,
// padding uses space/inset/*, radius uses the semantic radius/* names (radius/field, radius/pill) over primitives.
function roleFor(node, field) {
    if (field === 'itemSpacing')
        return 'layoutMode' in node && node.layoutMode === 'HORIZONTAL' ? /\/inline\// : /\/stack\//;
    if (field.indexOf('padding') === 0)
        return /\/inset\/|layout\/card-padding|density\/inset/;
    return /^radius\/[a-z]/;
}
function bestNumber(cands, node, n, wanted, field) {
    const hits = cands.filter(c => c.variable.resolvedType === 'FLOAT' && allows(c.scopes, wanted) && typeof valueFor(c, node) === 'number' && Math.abs(valueFor(c, node) - n) < 0.01);
    const role = roleFor(node, field);
    const score = (c) => (role.test(c.variable.name) ? 2 : 0) + (c.scopes.includes('ALL_SCOPES') ? 0 : 1);
    hits.sort((a, b) => score(b) - score(a));
    const top = hits.length ? score(hits[0]) : 0;
    return { c: hits[0] || null, ambiguous: hits.filter(h => score(h) === top).length > 1 };
}
function collect() {
    const out = [];
    const stack = [...figma.currentPage.selection];
    while (stack.length && out.length < MAX_NODES) {
        const n = stack.pop();
        out.push(n);
        if ('children' in n && n.type !== 'INSTANCE')
            stack.push(...n.children);
    }
    return out;
}
async function run(msg) {
    if (figma.currentPage.selection.length === 0) {
        figma.ui.postMessage({ type: 'status', text: 'Select at least one layer first.', error: true });
        return;
    }
    const nodes = collect();
    const cands = await candidates(nodes, msg.mode === 'bind');
    if (cands.length === 0) {
        figma.ui.postMessage({ type: 'status', text: msg.mode === 'scan' ? 'No tokens in use here yet. Use Bind to match against the library.' : 'No semantic variables found. Enable the DS · 00 Foundations library in this file.', error: true });
        return;
    }
    const tol = Math.max(0, Math.min(40, msg.tolerance));
    let raw = 0, bound = 0, matched = 0, unmatched = 0, ambiguous = 0;
    const unmatchedSamples = [];
    const note = (m, name) => { if (!m.c) {
        unmatched++;
        if (unmatchedSamples.length < 5)
            unmatchedSamples.push(name);
    }
    else {
        matched++;
        if (m.ambiguous)
            ambiguous++;
    } };
    for (const node of nodes) {
        if (msg.colors) {
            for (const prop of ['fills', 'strokes']) {
                if (!(prop in node))
                    continue;
                const paints = node[prop];
                if (paints === figma.mixed || !Array.isArray(paints))
                    continue;
                const wanted = prop === 'strokes' ? ['STROKE_COLOR'] : node.type === 'TEXT' ? ['TEXT_FILL'] : node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE' ? ['FRAME_FILL'] : ['SHAPE_FILL'];
                let changed = false;
                const next = paints.map(p => {
                    if (p.type !== 'SOLID' || (p.boundVariables && p.boundVariables.color))
                        return p;
                    raw++;
                    const m = bestColor(cands, node, p.color, wanted, tol);
                    note(m, node.name);
                    if (m.c && msg.mode === 'bind') {
                        changed = true;
                        bound++;
                        return figma.variables.setBoundVariableForPaint(p, 'color', m.c.variable);
                    }
                    return p;
                });
                if (changed)
                    node[prop] = next;
            }
        }
        if (msg.spacing) {
            const bv = (node.boundVariables || {});
            const fields = [];
            if ('layoutMode' in node && node.layoutMode !== 'NONE') {
                const f = node;
                fields.push(['itemSpacing', f.itemSpacing, ['GAP']], ['paddingTop', f.paddingTop, ['GAP']], ['paddingBottom', f.paddingBottom, ['GAP']], ['paddingLeft', f.paddingLeft, ['GAP']], ['paddingRight', f.paddingRight, ['GAP']]);
            }
            // radius on any layer that has one: frames, rectangles, components, instances
            if ('cornerRadius' in node && typeof node.cornerRadius === 'number')
                fields.push(['topLeftRadius', node.cornerRadius, ['CORNER_RADIUS']]);
            for (const [field, value, wanted] of fields) {
                if (bv[field] || value === 0)
                    continue;
                raw++;
                const m = bestNumber(cands, node, value, wanted, field);
                note(m, node.name);
                if (!m.c || msg.mode !== 'bind')
                    continue;
                const target = node;
                if (field === 'topLeftRadius') {
                    for (const f of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'])
                        target.setBoundVariable(f, m.c.variable);
                }
                else
                    target.setBoundVariable(field, m.c.variable);
                bound++;
            }
        }
    }
    const capped = nodes.length >= MAX_NODES ? ` Stopped at ${MAX_NODES} layers; select a smaller area for the rest.` : '';
    const verb = msg.mode === 'bind' ? `Bound ${bound} of ${raw} raw values.` : `Found ${raw} raw values; ${matched} match a token already used here (Bind also checks the library).`;
    const amb = ambiguous ? ` ${ambiguous} matched more than one token with the same value; check that the bound role fits the intent (TOK-02).` : '';
    const miss = unmatched ? ` ${unmatched} have no token${unmatchedSamples.length ? ' (e.g. ' + unmatchedSamples.join(', ') + ')' : ''}: request a token or fix the design.` : '';
    if (msg.mode === 'bind' && bound > 0)
        figma.currentPage.selection[0].setRelaunchData({ open: 'Re-check tokens on this layer' });
    figma.ui.postMessage({ type: 'status', text: verb + amb + miss + capped, error: false });
}
figma.ui.onmessage = async (message) => {
    if (message.type === 'resize') {
        figma.ui.resize(PANEL_WIDTH, Math.max(120, Math.min(900, Math.round(message.height))));
        return;
    }
    if (message.type === 'run') {
        try {
            await run(message);
        }
        catch (e) {
            figma.ui.postMessage({ type: 'status', text: "Couldn't scan this selection: " + (e instanceof Error ? e.message : String(e)), error: true });
        }
    }
};
