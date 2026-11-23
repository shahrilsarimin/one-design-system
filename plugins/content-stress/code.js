"use strict";
// DS Content Stress Test
// Replaces text in the selected layers with stress content so you can see
// truncation, wrapping and overflow problems (CMP-08, CNT-08). The original
// text is saved on each layer and can be restored with one click.
const PANEL_WIDTH = 300;
const MAX_TEXT = 500;
const KEY = 'ds-stress-original';
figma.showUI(__html__, { width: PANEL_WIDTH, height: 300, themeColors: true });
figma.root.setRelaunchData({ open: 'Stress test text in a selection' });
// Long single words that do not break, from booking and service products.
const LONG_WORDS = ['Pengesahan-tempahan-berjadual', 'Appointmentrescheduling', 'Perkhidmatanpenjagaanrambut', 'Notificationpreferences'];
// Malay runs about 30% longer than English in UI copy (CNT-08).
const MALAY = 'Tempahan anda telah disahkan dan juruteknik kami akan menghubungi anda sebelum temu janji bermula';
const DEFAULT_FACTOR = 1.3;
function repeatTo(sample, target) {
    let s = sample;
    while (s.length < target)
        s += ' ' + sample;
    return s.slice(0, target).replace(/\s+$/, '');
}
function textNodes() {
    const out = [];
    const stack = [...figma.currentPage.selection];
    while (stack.length && out.length < MAX_TEXT) {
        const n = stack.pop();
        if (n.type === 'TEXT')
            out.push(n);
        else if ('children' in n)
            stack.push(...n.children);
    }
    return out;
}
function stress(original, preset, factor) {
    const base = original.trim() || 'Label';
    switch (preset) {
        case 'long': {
            const f = Math.max(1.2, Math.min(4, factor || DEFAULT_FACTOR));
            return repeatTo(base, Math.ceil(base.length * f));
        }
        case 'longwords': return base.split(/\s+/).map((w, i) => (w.length > 3 ? LONG_WORDS[i % LONG_WORDS.length] : w)).join(' ');
        case 'numbers': return base.replace(/\d[\d,.]*/g, '1,234,567,890.99').replace(/^([^\d]*)$/, '$1 RM 1,234,567,890.99');
        case 'malay': return repeatTo(MALAY, Math.max(Math.ceil(base.length * Math.max(1, factor || DEFAULT_FACTOR)), 12));
        case 'empty': return '';
        default: return base;
    }
}
function snapshot(n) {
    const segs = n.characters.length
        ? n.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'textStyleId']).map(s => ({ start: s.start, end: s.end, fontName: s.fontName, fontSize: s.fontSize, fills: s.fills, textStyleId: s.textStyleId }))
        : [];
    return JSON.stringify({ v: 2, text: n.characters, segs });
}
async function restore(n, raw) {
    let saved;
    try {
        saved = JSON.parse(raw);
    }
    catch (_e) {
        saved = { v: 2, text: raw === ' ' ? '' : raw, segs: [] };
    }
    for (const s of saved.segs)
        await figma.loadFontAsync(s.fontName);
    n.characters = saved.text;
    for (const s of saved.segs) {
        if (s.end > n.characters.length)
            continue;
        if (s.textStyleId)
            await n.setRangeTextStyleIdAsync(s.start, s.end, s.textStyleId);
        else {
            n.setRangeFontName(s.start, s.end, s.fontName);
            n.setRangeFontSize(s.start, s.end, s.fontSize);
        }
        n.setRangeFills(s.start, s.end, s.fills);
    }
}
async function run(preset, factor) {
    const nodes = textNodes();
    if (nodes.length === 0) {
        figma.ui.postMessage({ type: 'status', text: 'Select a frame or text layers first.', error: true });
        return;
    }
    let changed = 0, skipped = 0;
    for (const n of nodes) {
        if (n.hasMissingFont) {
            skipped++;
            continue;
        }
        try {
            if (n.characters.length > 0) {
                for (const f of n.getRangeAllFontNames(0, n.characters.length))
                    await figma.loadFontAsync(f);
            }
            else if (n.fontName !== figma.mixed) {
                await figma.loadFontAsync(n.fontName);
            }
            else {
                skipped++;
                continue;
            }
        }
        catch (_e) {
            skipped++;
            continue;
        }
        if (preset === 'restore') {
            const saved = n.getPluginData(KEY);
            if (saved) {
                await restore(n, saved);
                n.setPluginData(KEY, '');
                changed++;
            }
            continue;
        }
        if (!n.getPluginData(KEY))
            n.setPluginData(KEY, snapshot(n));
        // Older snapshots stored the plain text; read either form so one legacy layer never stops the run.
        const raw = n.getPluginData(KEY);
        let original;
        try {
            original = JSON.parse(raw).text;
        }
        catch (_e) {
            original = raw === ' ' ? '' : raw;
        }
        n.characters = stress(original, preset, factor);
        changed++;
    }
    const capped = nodes.length >= MAX_TEXT ? ` Stopped at ${MAX_TEXT} text layers.` : '';
    const verb = preset === 'restore' ? `Restored ${changed} text layers.` : `Changed ${changed} text layers. Check for clipping, overlap and broken wrapping, then restore.`;
    figma.ui.postMessage({ type: 'status', text: verb + (skipped ? ` Skipped ${skipped} with missing fonts.` : '') + capped, error: false });
}
figma.ui.onmessage = async (m) => {
    if (m.type === 'resize') {
        figma.ui.resize(PANEL_WIDTH, Math.max(120, Math.min(900, Math.round(m.height))));
        return;
    }
    if (m.type === 'run') {
        try {
            await run(m.preset, m.factor);
        }
        catch (e) {
            figma.ui.postMessage({ type: 'status', text: "Couldn't stress-test this selection: " + (e instanceof Error ? e.message : String(e)), error: true });
        }
    }
};
