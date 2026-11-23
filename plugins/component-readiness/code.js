"use strict";
// DS Component Readiness
// Audits selected components or component sets against the definition of done
// in specs/03-components.md (CMP-01 to CMP-09) for the checks that can be automated,
// and gives a readiness score with a fix list. It never changes layers; it only
// stores a relaunch button on the file so the check is one click away next time.
const PANEL_WIDTH = 340;
const MAX_NODES = 3000;
figma.showUI(__html__, { width: PANEL_WIDTH, height: 380, themeColors: true });
figma.root.setRelaunchData({ open: 'Check component readiness' });
const DEFAULT_NAME = /^(Frame|Rectangle|Ellipse|Group|Vector|Line|Polygon|Star|Text|Component|Instance)( \d+)?$/;
function walk(root) {
    const out = [];
    const stack = [root];
    while (stack.length && out.length < MAX_NODES) {
        const n = stack.pop();
        out.push(n);
        if ('children' in n && n.type !== 'INSTANCE')
            stack.push(...n.children);
    }
    return out;
}
function rawPaints(n) {
    let c = 0;
    for (const prop of ['fills', 'strokes']) {
        if (!(prop in n))
            continue;
        const ps = n[prop];
        if (ps === figma.mixed || !Array.isArray(ps))
            continue;
        for (const p of ps)
            if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color))
                c++;
    }
    return c;
}
function rawSpacing(n) {
    if (!('layoutMode' in n) || n.layoutMode === 'NONE')
        return 0;
    const f = n;
    const bv = (f.boundVariables || {});
    let c = 0;
    for (const k of ['itemSpacing', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight']) {
        if (f[k] !== 0 && !bv[k])
            c++;
    }
    return c;
}
function rawRadius(n) {
    if (!('cornerRadius' in n))
        return 0;
    const bv = (n.boundVariables || {});
    const r = n.cornerRadius;
    if (r === figma.mixed)
        return ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].filter(k => n[k] > 0 && !bv[k]).length;
    return r > 0 && !bv.topLeftRadius && !bv.cornerRadius ? 1 : 0;
}
function rawStroke(n) {
    if (!('strokes' in n))
        return 0;
    const g = n;
    if (!Array.isArray(g.strokes) || !g.strokes.some(p => p.visible !== false))
        return 0;
    const bv = (g.boundVariables || {});
    if (bv.strokeWeight)
        return 0;
    if ('strokeTopWeight' in g)
        return ['Top', 'Bottom', 'Left', 'Right'].some(s => g[('stroke' + s + 'Weight')] > 0 && !bv['stroke' + s + 'Weight']) ? 1 : 0;
    return g.strokeWeight > 0 ? 1 : 0;
}
// A local frame named like a library icon or component is a detached copy.
const DETACHED = /^(icon\/|Icon\/|Button|Badge|Avatar|Chip)/;
function audit(node) {
    const checks = [];
    const variants = node.type === 'COMPONENT_SET' ? node.children : [node];
    const sample = variants[0];
    const desc = (node.description || '').toLowerCase();
    const hasUse = /use when|use:/.test(desc), hasAvoid = /not use|avoid:/.test(desc);
    checks.push({ id: 'CMP-09', label: 'Description has purpose, Use and Avoid', pass: desc.length > 40 && hasUse && hasAvoid, detail: desc ? 'Add the missing parts: a purpose sentence, "Use:" and "Avoid:".' : 'Description is empty. Write a purpose sentence, then "Use:" and "Avoid:".' });
    checks.push({ id: 'CMP-01', label: 'Root uses auto layout', pass: variants.every(v => v.layoutMode !== 'NONE'), detail: 'Turn on auto layout for every variant root.' });
    let raw = 0, rawGap = 0, badNames = 0, nodes = 0, rawRad = 0, rawStr = 0, unstyled = 0, detached = 0;
    const badSamples = [];
    for (const v of variants) {
        for (const n of walk(v)) {
            nodes++;
            raw += rawPaints(n);
            rawGap += rawSpacing(n);
            rawRad += rawRadius(n);
            rawStr += rawStroke(n);
            if (n.type === 'TEXT' && !n.textStyleId)
                unstyled++;
            if (n.type === 'FRAME' && DETACHED.test(n.name))
                detached++;
            if (n !== v && DEFAULT_NAME.test(n.name)) {
                badNames++;
                if (badSamples.length < 3)
                    badSamples.push(n.name);
            }
        }
    }
    checks.push({ id: 'CMP-02', label: 'Colours bound to variables', pass: raw === 0, detail: `${raw} raw colour values. Run DS Token Swapper.` });
    checks.push({ id: 'CMP-02', label: 'Spacing bound to variables', pass: rawGap === 0, detail: `${rawGap} raw gap or padding values.` });
    checks.push({ id: 'CMP-02', label: 'Radius and stroke weight bound to variables', pass: rawRad === 0 && rawStr === 0, detail: `${rawRad} raw radii, ${rawStr} raw stroke weights.` });
    checks.push({ id: 'CMP-02', label: 'Text uses library text styles', pass: unstyled === 0, detail: `${unstyled} text layers without a text style.` });
    checks.push({ id: 'CMP-02', label: 'Nested parts are instances, not detached copies', pass: detached === 0, detail: `${detached} frames named like a library component. Swap in the instance.` });
    checks.push({ id: 'CMP-04', label: 'Layers named by role', pass: badNames === 0, detail: `${badNames} default layer names (e.g. ${badSamples.join(', ')}).` });
    if (node.type === 'COMPONENT_SET') {
        const defs = node.componentPropertyDefinitions;
        checks.push({ id: 'CMP-04', label: 'Under 100 variants', pass: variants.length <= 100, detail: `${variants.length} variants. Split into sub-components or use booleans and slots.` });
        // Matrices (specs/03-components.md): every axis has two or more options and every combination is built,
        // except combinations that cannot exist (a Selected value above the Options count).
        const axes = Object.keys(defs).filter(k => defs[k].type === 'VARIANT');
        const single = axes.filter(k => (defs[k].variantOptions || []).length < 2).map(k => k.split('#')[0]);
        checks.push({ id: 'CMP-04', label: 'Every axis has two or more options', pass: single.length === 0, detail: single.length ? `Single-option axis: ${single.join(', ')}. Add a real second option or use a boolean.` : 'Every axis offers a choice.' });
        const lowerSizes = axes.filter(k => /^Size$/.test(k.split('#')[0]) && (defs[k].variantOptions || []).some(o => /^(xs|sm|md|lg|xl)$/.test(o)));
        checks.push({ id: 'CMP-04', label: 'Size values are words', pass: lowerSizes.length === 0, detail: lowerSizes.length ? 'Use Large, Medium, Small, Extra small instead of lg, md, sm, xs.' : 'Sizes read Large, Medium, Small, Extra small.' });
        // Option order (specs/03-components.md): sizes run large to small, viewports mobile to desktop, numbers ascending.
        const SIZE = ['Extra large', 'Large', 'Medium', 'Small', 'Extra small'], VIEW = ['Mobile', 'Tablet', 'Laptop', 'Desktop'];
        const ranked = (o, ref) => { const r = o.map(x => ref.indexOf(x)); return r.every(x => x >= 0) ? r.every((x, i) => i === 0 || x > r[i - 1]) : true; };
        const badOrder = axes.filter(k => {
            const n = k.split('#')[0], o = defs[k].variantOptions || [];
            if (n === 'Size')
                return !ranked(o, SIZE);
            if (n === 'Viewport')
                return !ranked(o, VIEW);
            return o.length > 1 && o.every(x => /^\d+(\.\d+)?$/.test(x)) && !o.every((x, i) => i === 0 || Number(x) > Number(o[i - 1]));
        }).map(k => k.split('#')[0]);
        checks.push({ id: 'CMP-04', label: 'Options in reading order', pass: badOrder.length === 0, detail: badOrder.length ? `Reorder: ${badOrder.join(', ')}. Sizes Large to Small, viewports Mobile to Desktop, numbers ascending.` : 'Sizes, viewports and numbers are in reading order.' });
        const built = new Set(variants.map(v => v.name.split(', ').map(p => p.trim()).sort().join(', ')));
        let combos = [{}];
        for (const k of axes) {
            const next = [];
            for (const c of combos)
                for (const o of defs[k].variantOptions || []) {
                    const d = {};
                    for (const x in c)
                        d[x] = c[x];
                    d[k.split('#')[0]] = o;
                    next.push(d);
                }
            combos = next;
        }
        const impossible = (c) => c.Selected !== undefined && c.Options !== undefined && Number(c.Selected) > Number(c.Options);
        const missing = combos.filter(c => !impossible(c) && !built.has(Object.entries(c).map(([k, v]) => `${k}=${v}`).sort().join(', ')));
        checks.push({ id: 'CMP-03', label: 'Variant matrix complete', pass: missing.length === 0, detail: missing.length ? `${missing.length} combinations missing (e.g. ${Object.entries(missing[0]).map(([k, v]) => `${k}=${v}`).join(', ')}).` : 'Every choice in the properties panel resolves to a built variant.' });
        // Naming convention (specs/03-components.md): Title case axes and text properties, "Show <part>" booleans.
        const badProps = Object.keys(defs).filter(k => {
            const n = k.split('#')[0], t = defs[k].type;
            if (t === 'BOOLEAN')
                return !/^Show [a-z0-9][a-z0-9 ]*$/.test(n);
            return !/^[A-Z][A-Za-z0-9]*( [A-Za-z0-9]+)*$/.test(n);
        }).map(k => k.split('#')[0]);
        checks.push({ id: 'CMP-04', label: 'Property names follow the convention', pass: badProps.length === 0, detail: badProps.length ? `Rename: ${badProps.join(', ')}. Title case axes and text, "Show <part>" booleans.` : 'Title case axes and text, "Show <part>" booleans.' });
        // Interactive sets need a State axis with Default and Disabled at least; states beyond the built axis
        // are specified through state tokens. Static sets need no State axis.
        const stateKey = Object.keys(defs).find(k => k.split('#')[0] === 'State');
        const opts = stateKey ? (defs[stateKey].variantOptions || []) : [];
        // Interactive by name; containers (Button group, Tab bar) hold instances that carry their own states.
        const interactive = (/button|field|input|chip|switch|checkbox|radio|select|slider/i.test(node.name) && !/group|bar$/i.test(node.name));
        const statesOk = !interactive || (opts.includes('Default') && opts.some(o => /Disabled|Off|Closed/.test(o))) || !!Object.keys(defs).find(k => /^(Selected|Value)$/.test(k.split('#')[0]));
        checks.push({ id: 'CMP-03', label: 'States covered', pass: statesOk, detail: statesOk ? 'Required states present (others are specified via state tokens).' : 'Add a State axis with Default and Disabled (Off or Closed for toggles).' });
    }
    else {
        checks.push({ id: 'CMP-03', label: 'States covered', pass: true, detail: 'Single component: no states required unless it is interactive.' });
    }
    const passed = checks.filter(c => c.pass).length;
    return { name: node.name, id: node.id, score: Math.round((passed / checks.length) * 100), checks, nodes, sampleName: sample ? sample.name : '' };
}
function run() {
    const targets = [];
    for (const n of figma.currentPage.selection) {
        if (n.type === 'COMPONENT_SET')
            targets.push(n);
        else if (n.type === 'COMPONENT')
            targets.push(n.parent && n.parent.type === 'COMPONENT_SET' ? n.parent : n);
    }
    const unique = targets.filter((t, i) => targets.findIndex(x => x.id === t.id) === i).slice(0, 20);
    if (unique.length === 0) {
        figma.ui.postMessage({ type: 'result', error: 'Select one or more components or component sets.' });
        return;
    }
    figma.ui.postMessage({ type: 'result', reports: unique.map(audit) });
}
figma.ui.onmessage = (m) => {
    if (m.type === 'resize') {
        figma.ui.resize(PANEL_WIDTH, Math.max(140, Math.min(900, Math.round(m.height))));
        return;
    }
    if (m.type === 'run') {
        try {
            run();
        }
        catch (e) {
            figma.ui.postMessage({ type: 'result', error: "Couldn't check this component: " + (e instanceof Error ? e.message : String(e)) });
        }
    }
};
