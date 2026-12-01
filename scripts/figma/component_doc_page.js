// One DS · component doc pages (Core 1.27.0). Stored once in the file (shared plugin data "onedocs"/"js") and run per batch
// with DOCS = compact entries from scripts/figma/emit_doc_call.py: {n name, p purpose, a [role, name, keyboard, announce],
// alt alternatives, c code (1 = React + Code Connect), r reference (0 none, 1 kit study, 2 agency study), h changelog rows,
// f optional folded card text}. Everything else comes from Figma: the old "Doc · <Name>" card (anatomy, states, do, don't,
// platforms, breakpoint, In Make), the set's property definitions and its live variable bindings. For each entry the set
// moves to its own page, "<Name> / Doc" (11 sections, Radio layout) is drawn beside it and the old card is removed.
const VK = {"surface":"e0bd91bce7b45591728bb37d7ca721a483652503","sunken":"21bac05af4593a532bde1105aaf7cde07c18af9a","text":"6564c4a2eedeccea2cf5298725eb44231da2152f","text2":"8442714f9b28c33ece8c1d20be8cbe6b6c2b3a65","text3":"52bfe6c7928fbdc107ad36460544d5cf0acb3c64","border":"a8ff5966eafb0a14eb961831a9a037273c52592b","subtle":"edc02483e33dd3daa48409fec94b2f4742eb6007","okB":"be251b5b00fbe099d92f2df4415529e5b00e5211","okT":"6f50da82120336e31f5777698af9b79ddf888938","noB":"7a22b2e468fb778149d369a94c21281894d16cf3","noT":"e945ba1d952bb4315b51c1823d1baef277fffffd","insetXl":"918d208c8c50d2004c4e808d9101f22e5d7f6ba4","insetLg":"63f1e49c814d3bafb70ca83dade80879cab994e1","insetMd":"7c6545176a50d1bbb0e86274171f827c866c79ac","group":"8735370067e4c674c3058e626444e0ee0f5cb1ee","md":"3309574ee290d02e778f4d8cfbf7bc7927781b1c","sm":"7181c2bf9efff301c7ee3be9e9351ef48299dea6","xs":"dfcbbf216f3129e8df77bf6b25fcbee6dc810e6b","inlineMd":"a65951b965a82208ac25142f912a65f92139ccd4","radiusLg":"e7b2ec4dbe7ba7788275604dfd904a7e2523aa86","radiusMd":"3541924067eb2015e14d28225a1d4db135e75073","bw":"370387cc3214ee1c4464434c98b4319a3d93e4ac"};
const SK = {"overline":"c7ddd99eccfa943f9a502b993cf2faf3c385efe0","title":"9b97ba345867fc1df2e7bf9652b3eefec9b005a7","h":"f57bf10121191254832d2c9ff8b2c507b1342407","lead":"03c4ec42d9c0e555ceb583d46b4b735ff54cc640","body":"b5100f08cd93aa49ac4960593f71bf518470e2d3","small":"28686f8817d8719437d74673d6d2b3db544a3979","label":"55baff85aeb2c8f4c0511dc384cc89f073be255b","labelMd":"fe23a0ee3d0aaf800df2ee0d13f6b943b84ab483","caption":"e12e51b7dfaa9dc41e0653866e3b97466db49bed","code":"feb0b58cdbef185f8c779a52aff99a50a2be71d5"};
const V = {}, S = {};
for (const k in VK) V[k] = await figma.variables.importVariableByKeyAsync(VK[k]);
for (const k in SK) { S[k] = await figma.importStyleByKeyAsync(SK[k]); await figma.loadFontAsync(S[k].fontName); }
const W = 1200, IN = W - 96;
const paint = (v) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v);
const fill = (n, v) => { n.fills = [paint(v)]; };
const bind = (n, props, v) => { for (const p of props) n.setBoundVariable(p, v); };
const box = (dir, name, o = {}) => { const f = figma.createAutoLayout(dir, { name }); f.fills = []; if (o.fill) fill(f, o.fill); if (o.pad) bind(f, ["paddingTop", "paddingBottom", "paddingLeft", "paddingRight"], o.pad); if (o.gap) bind(f, ["itemSpacing"], o.gap); if (o.r) bind(f, ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"], o.r); return f; };
const txt = (s, style, color, w) => { const t = figma.createText(); t.textStyleId = S[style].id; t.characters = String(s || "–"); fill(t, V[color]); if (w) { t.resize(w, t.height); t.textAutoResize = "HEIGHT"; } return t; };
const add = (p, c, fillW) => { p.appendChild(c); if (fillW) c.layoutSizingHorizontal = "FILL"; return c; };
const rule = (n, side) => { n.strokes = [paint(V.subtle)]; n.strokeWeight = 0; n[side] = 1; };
const hexOf = (c) => "#" + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join("").toUpperCase();

function table(parent, cols, rows, widths) {
  const room = IN - 32 - (cols.length - 1) * 16, sum = widths.reduce((a, b) => a + b, 0);
  widths = widths.map(w => Math.floor(w * room / sum));
  const t = add(parent, box("VERTICAL", "Table"), true); t.itemSpacing = 0;
  const row = (cells, head) => {
    const r = add(t, box("HORIZONTAL", head ? "Header" : "Row", { fill: head ? V.sunken : null }), true);
    r.paddingTop = r.paddingBottom = 10; bind(r, ["paddingLeft", "paddingRight"], V.insetMd); bind(r, ["itemSpacing"], V.inlineMd);
    if (!head) { r.strokes = [paint(V.subtle)]; r.strokeTopWeight = r.strokeLeftWeight = r.strokeRightWeight = 0; r.strokeBottomWeight = 1; }
    cells.forEach((c, i) => add(r, txt(c, head ? "label" : "small", head ? "text2" : (i ? "text2" : "text"), widths[i])));
  };
  row(cols, true); rows.forEach(r => row(r, false)); return t;
}
function bullets(parent, items) { const l = add(parent, box("VERTICAL", "List", { gap: V.xs }), true); for (const s of items.filter(Boolean)) add(l, txt("•  " + s, "body", "text", IN)); return l; }
function section(doc, n, title, sub) {
  const s = add(doc, box("VERTICAL", `${n} ${title}`, { gap: V.md }), true);
  bind(s, ["paddingLeft", "paddingRight"], V.insetXl); s.paddingTop = s.paddingBottom = 40;
  s.strokes = [paint(V.subtle)]; s.strokeTopWeight = 1; s.strokeBottomWeight = s.strokeLeftWeight = s.strokeRightWeight = 0;
  const h = add(s, box("VERTICAL", "Heading", { gap: V.xs }), true);
  add(h, txt(n, "overline", "text3")); add(h, txt(title, "h", "text")); add(h, txt(sub, "small", "text2"));
  return s;
}
function fit(inst, maxW, maxH) { const k = Math.min(1, maxW / inst.width, maxH / inst.height); if (k < 1) inst.rescale(k); return inst; }
function oldText(card, frameName) { if (!card) return ""; if (frameName === "purpose") { const t = card.findOne(n => n.type === "TEXT" && n.name === "purpose"); return t ? t.characters : ""; } if (!card) return ""; const f = card.findOne(n => n.type === "FRAME" && n.name === frameName); if (!f) return ""; const ts = f.findAll(n => n.type === "TEXT"); return ts.length > 1 ? ts.slice(1).map(t => t.characters).join(" ") : ""; }

const out = [];
for (const D of DOCS) {
  const catPage = figma.root.children.find(p => p.name === CATS[D.n]);
  let local = null;
  D.name = D.n;
  const isSet = n => (n.type === "COMPONENT_SET" || n.type === "COMPONENT") && n.name === D.name;
  for (const pg of [catPage, figma.root.children.find(p => p.name === D.name)].filter(Boolean)) { await pg.loadAsync(); local = pg.findChild(isSet); if (local) break; }
  if (!local) { out.push([D.name, "set not found"]); continue; }
  const fromPage = local.parent;
  const card = (catPage || fromPage).findChild(n => n.type === "FRAME" && n.name === "Doc · " + D.name);
  let page = fromPage.name === D.name ? fromPage : figma.root.children.find(p => p.name === D.name && p !== fromPage);
  if (!page) {
    const order = Object.keys(CATS).filter(k => CATS[k] === CATS[D.n]); const mine = order.indexOf(D.name);
    let at = figma.root.children.indexOf(catPage) + 1;
    while (at < figma.root.children.length && order.indexOf(figma.root.children[at].name) > -1 && order.indexOf(figma.root.children[at].name) < mine) at++;
    page = figma.createPage(); page.name = D.name; figma.root.insertChild(at, page);
  }
  await page.loadAsync();
  const prev = page.findChild(n => n.name === D.name + " / Doc"); if (prev) prev.remove();
  // Fold old card text
  // Folded card text survives reruns: saved in shared plugin data the first time the card is read.
  const saved = JSON.parse(figma.root.getSharedPluginData("onedocs", "fold:" + D.name) || "{}");
  const O = Object.assign({}, saved, D.f || {});
  if (card) { const fresh = { purp: oldText(card, "purpose"), anat: oldText(card, "Anatomy"), states: oldText(card, "States"), do: oldText(card, "Do"), dont: oldText(card, "Don't"), plat: oldText(card, "Platforms"), bp: oldText(card, "Breakpoint"), make: oldText(card, "In Make") }; for (const k in fresh) if (fresh[k]) O[k] = fresh[k]; figma.root.setSharedPluginData("onedocs", "fold:" + D.name, JSON.stringify(O)); }
  const REF = [["None", "Built for One from its own tokens", "No outside reference file; DESIGN-LANGUAGE is the source"], ["Reference kit, page study (name withheld, DEC-16)", "Rebuilt from Core parts and One tokens", "Same job, One look; no copied art or names"], ["Agency website study (name withheld, DEC-16)", "Rebuilt as a One section or part", "Covers the same page need with One components"]];
  D.category = catPage ? catPage.name : CATS[D.n];
  D.purpose = O.purp || D.p;
  const anat = (O.anat || "").split(" · ").map(x => x.trim()).filter(Boolean);
  const states = O.states || "";
  D.meta = { Status: "Stable", Version: "1.27.0", Owner: "One DS", Updated: "1 Dec 2026", Code: D.c ? "React + Code Connect" : "Planned" };
  const oDo = O.do || "", oDont = O.dont || "", oPlat = O.plat || "", oBp = O.bp || "", oMake = O.make || "";
  const cap = (x) => x ? x[0].toUpperCase() + x.slice(1) : x;
  const overview = [D.purpose.replace(/\.$/, ""), oDo && "Use when: " + cap(oDo), oDont && "Do not use when: " + cap(oDont), D.alt && "Instead consider: " + D.alt].filter(Boolean);
  const ai = ["Pick it for: " + D.purpose.replace(/\.$/, "").toLowerCase(), oDo && cap(oDo), D.alt && "Otherwise consider " + D.alt, D.c ? `Code: <${D.n.replace(/(^|\s)(\w)/g, (m, a, b) => b.toUpperCase()).replace(/\W/g, "")}> from @one/ds` : "Code: not built yet; build from tokens or ask for it"].filter(Boolean);
  // Doc frame
  const doc = box("VERTICAL", D.name + " / Doc", { fill: V.surface, r: V.radiusLg }); doc.itemSpacing = 0; doc.clipsContent = true;
  page.appendChild(doc); doc.x = 0; doc.y = 0; doc.resize(W, 100); doc.counterAxisSizingMode = "FIXED";
  doc.strokes = [paint(V.border)]; doc.strokeWeight = 1;
  // Header
  const hd = add(doc, box("VERTICAL", "Header", { fill: V.sunken, gap: V.md }), true);
  bind(hd, ["paddingLeft", "paddingRight"], V.insetXl); hd.paddingTop = 56; hd.paddingBottom = 40;
  add(hd, txt(`Components · ${D.category}`, "overline", "text3"));
  add(hd, txt(D.name, "title", "text"));
  add(hd, txt(D.purpose, "lead", "text2", IN));
  const meta = add(hd, box("HORIZONTAL", "Meta", { gap: V.group }), true); meta.paddingTop = 8;
  for (const [k, v] of Object.entries(D.meta)) { const m = add(meta, box("VERTICAL", k, { gap: V.xs })); add(m, txt(k, "caption", "text3")); add(m, txt(v, "labelMd", "text")); }
  // 01 Overview
  bullets(section(doc, "01", "Overview", "What it is, when to use it and when not."), overview);
  // 02 Examples
  const ex = section(doc, "02", "Examples", "Instances with sample content, straight from the library.");
  const stage = add(ex, box("HORIZONTAL", "Stage", { fill: V.sunken, pad: V.insetLg, gap: V.group, r: V.radiusMd }), true);
  stage.layoutWrap = "WRAP"; stage.counterAxisSpacing = 24; stage.counterAxisAlignItems = "CENTER";
  const variants = local.type === "COMPONENT_SET" ? local.children.filter(c => c.type === "COMPONENT") : [local];
  const pick = []; const seen = new Set();
  if (variants.length <= 6) pick.push(...variants); else for (const c of variants) { const props = c.variantProperties || {}; const st = props.State; if (st && !/^(Default|Selected|On)$/.test(st)) continue; const sig = Object.entries(props).filter(([k]) => k !== "State").map(x => x.join("=")).join(","); if (seen.has(sig)) continue; seen.add(sig); pick.push(c); if (pick.length === 6) break; }
  if (!pick.length) pick.push(variants[0]);
  pick.splice(6);
  const perRow = pick.length > 2 && pick.every(c => c.width < 320) ? 3 : 1;
  for (const c of pick) { const cell = add(stage, box("VERTICAL", "Example", { gap: V.xs })); const i = fit(c.createInstance(), perRow > 1 ? 320 : IN - 48, 640); add(cell, i); add(cell, txt(Object.entries(c.variantProperties || { Variant: "Default" }).map(x => x.join(" ")).join(" · "), "caption", "text3")); }
  // 03 Anatomy
  bullets(section(doc, "03", "Anatomy", "Parts of the component, in reading order."), (anat.length ? anat : ["See the matrix beside this doc"]).map((a, i) => `${i + 1}  ${cap(a)}`));
  // 04 Variants and states
  const vs = section(doc, "04", "Variants and states", "Every property and value. The full matrix sits to the right of this doc.");
  let defs = {}; try { defs = local.componentPropertyDefinitions; } catch (e) {}
  const KIND = { VARIANT: "Variant", TEXT: "Text", BOOLEAN: "Boolean", INSTANCE_SWAP: "Instance swap", SLOT: "Slot" };
  const rows = Object.entries(defs).sort((a, b) => (a[1].type === "VARIANT" ? 0 : 1) - (b[1].type === "VARIANT" ? 0 : 1)).map(([k, d]) => {
    const vals = d.type === "VARIANT" ? (d.variantOptions || []).join(", ") : KIND[d.type] || d.type;
    let dv = d.type === "BOOLEAN" ? (d.defaultValue ? "On" : "Off") : d.type === "INSTANCE_SWAP" ? "Library default" : String(d.defaultValue == null ? "–" : d.defaultValue);
    if (dv.length > 60) dv = dv.slice(0, 57) + "…";
    const note = d.type === "VARIANT" && k === "State" ? "Interaction states in code use the global focus ring" : d.type === "SLOT" ? "Holds nested components" : "";
    return [k.split("#")[0], vals, dv, note]; });
  table(vs, ["Property", "Values", "Default", "Notes"], rows.length ? rows : [["–", "Single component", "–", ""]], [220, 470, 180, 194]);
  if (states) add(vs, txt("States: " + states, "small", "text2", IN));
  // 05 Usage
  const us = section(doc, "05", "Usage", "Do and don't.");  // subtitle changes below when there is no visual pair
  const pair = add(us, box("HORIZONTAL", "Do and don't", { gap: V.group }), true);
  const setText = async (t, str) => { const fonts = t.fontName === figma.mixed ? t.getStyledTextSegments(["fontName"]).map(x => x.fontName) : [t.fontName]; for (const f of fonts) await figma.loadFontAsync(f); t.characters = str; };
  const texts = (n) => n.findAll(x => x.type === "TEXT" && x.visible && x.characters.trim().length > 1);
  // Builds a visual misuse from the component's own instances, picked from the wording of the rule. Returns what it shows.
  const dontVisual = async (pane, rule, base) => {
    const r = rule.toLowerCase(); const one = () => base.createInstance();
    const group = (dir) => { const f = box(dir, "Misuse", { gap: V.sm }); f.counterAxisAlignItems = "CENTER"; pane.appendChild(f); return f; };
    const m = r.match(/(?:more than|over|above|max(?:imum)?|at most)\s+~?(\d+)/);
    if (m && +m[1] < 12) { const n = Math.min(+m[1] + 1, 8); const f = group(base.width > base.height * 1.6 ? "VERTICAL" : "HORIZONTAL"); if (f.layoutMode === "HORIZONTAL") { f.layoutWrap = "WRAP"; f.resize(Math.max(base.width * 3 + 32, 440), f.height); f.primaryAxisSizingMode = "FIXED"; } for (let i = 0; i < n; i++) f.appendChild(one()); fit(f, 460, 300); return `${n} at once, more than the rule allows`; }
    if (/cards in cards|in cards|dialogs on dialogs|stack|nest|on top of|inside another|in a (card|dialog|sheet)/.test(r)) { const f = figma.createFrame(); f.name = "Misuse"; f.fills = []; f.clipsContent = false; const a = one(), b = one(); f.appendChild(a); f.appendChild(b); b.x = Math.min(48, a.width * 0.15); b.y = Math.min(48, a.height * 0.25); f.resize(b.x + b.width, b.y + b.height); pane.appendChild(f); fit(f, 460, 300); return "one stacked on another"; }
    if (/\btwo\b|side by side|more than one|multiple|several|both|mixing|mixed/.test(r)) { const f = group("HORIZONTAL"); f.appendChild(one()); const v2 = (base.parent && base.parent.type === "COMPONENT_SET") ? base.parent.children.find(c => c !== base && c.type === "COMPONENT" && !/Disabled|Hover|Pressed|Focus/.test(c.name)) : null; f.appendChild(/mix/.test(r) && v2 ? v2.createInstance() : one()); fit(f, 460, 300); return /mix/.test(r) && v2 ? "mixed variants side by side" : "two competing side by side"; }
    if (/colou?r/.test(r)) { const i = one(); pane.appendChild(i); fit(i, 440, 300); const shape = [i, ...i.findAll(x => "fills" in x && x.type !== "TEXT" && Array.isArray(x.fills) && x.fills.some(f => f.type === "SOLID" && f.visible !== false))].find(x => Array.isArray(x.fills) && x.fills.some(f => f.type === "SOLID")); if (shape) shape.fills = [{ type: "SOLID", color: { r: 0.88, g: 0.25, b: 0.98 } }]; const t = texts(i)[0]; if (t) t.fills = [{ type: "SOLID", color: { r: 0.98, g: 0.85, b: 0.2 } }]; return "a custom colour outside the tokens"; }
    if (/long|truncat|characters|wrap|words|paragraph/.test(r)) { const i = one(); pane.appendChild(i); const ts = texts(i).sort((a, b) => b.characters.length - a.characters.length); if (ts[0]) await setText(ts[0], "Please remember to review every booking detail carefully before you continue to the next step today"); fit(i, 440, 300); return "a long label that wraps and crowds the layout"; }
    if (/placeholder|label|aria|name|tooltip|without|no (visible|text)/.test(r)) { const i = one(); pane.appendChild(i); const t = texts(i)[0]; if (t) t.visible = false; fit(i, 440, 300); return "the label removed, so the purpose is unclear"; }
    const i = one(); pane.appendChild(i); const t = texts(i)[0]; if (t) await setText(t, "CLICK HERE!"); fit(i, 440, 300); return t ? "vague, shouty copy instead of a clear label" : "used out of context";
  };
  const doDont = async (label, text, barV, txtV, withInst) => {
    const col = add(pair, box("VERTICAL", label, { gap: V.sm })); col.layoutSizingHorizontal = "FILL";
    const pane = add(col, box("VERTICAL", "Pane", { fill: V.sunken, pad: V.insetLg, r: V.radiusMd }), true); pane.primaryAxisAlignItems = "CENTER"; pane.counterAxisAlignItems = "CENTER"; pane.minHeight = 240; pane.clipsContent = true;
    let shown = "";
    if (withInst) add(pane, fit(variants[0].createInstance(), 440, 300)); else shown = await dontVisual(pane, text, variants[0]);
    const bar = figma.createRectangle(); bar.name = "Bar"; add(col, bar, true); bar.resize(bar.width, 3); fill(bar, barV);
    add(col, txt(label, "label", txtV)); add(col, txt(cap(text), "small", "text2", 528));
    if (shown) add(col, txt("Shown: " + shown, "caption", "text3", 528));
  };
  // Owner review (1 Dec 2026): the visual pair only where the Don't shows a real misuse (D.v, figma/doc-visual-donts.json);
  // everywhere else Usage states the Do in one line and drops the Don't. D.noUsage drops both (Phone field).
  if (D.v) { await doDont("Do", oDo || "Use it for its one job: " + D.purpose, V.okB, "okT", true); await doDont("Don't", oDont || "", V.noB, "noT", false); }
  else { pair.remove(); if (!D.noUsage && oDo) { const row = add(us, box("HORIZONTAL", "Do"), true); row.itemSpacing = 12; add(row, txt("Do", "label", "okT")); const r = add(row, txt(cap(oDo), "small", "text2", 600)); r.layoutSizingHorizontal = "FILL"; } us.children.find(c => c.name === "Heading").children[2].characters = D.noUsage ? "Platform notes." : "When to use it."; }
  if (oPlat || oBp) add(us, txt("Platforms: " + [oPlat, oBp].filter(Boolean).join(" "), "small", "text2", IN));
  // 06 Content
  bullets(section(doc, "06", "Content", "Wording rules in English and Bahasa Malaysia."), ["Sentence case, plain words, no exclamation marks", "Sample copy uses invented local names (Seri Studio)", "Labels stay short enough for Bahasa Malaysia, which often runs longer than English", "Numbers, dates and amounts follow the locale (RM 1,250.00; 2 Dec 2026)"]);
  // 07 Accessibility
  bullets(section(doc, "07", "Accessibility", "WCAG 2.2 AA requirements for design and build."), ["Role: " + D.a[0], "Name: " + D.a[1], "Keyboard: " + D.a[2], "Announce: " + D.a[3], "Target: platform/touch-target (44 iOS, 48 Android, 40 web)", "WCAG 2.2 AA: text 4.5:1, parts and focus 3:1 (GRD-09 to GRD-14)"]);
  // 08 Tokens (live bindings)
  const tk = section(doc, "08", "Tokens", "Variables bound in this component, resolved in the default theme.");
  const ids = new Set(); const SKIP = /^(font|size|line-height|weight|letter-spacing)\//;
  const own = []; const walk = (n) => { own.push(n); if (n.type !== "INSTANCE" && "children" in n) n.children.forEach(walk); }; walk(local);
  for (const n of own) { const bv = n.boundVariables || {}; for (const k in bv) for (const a of [].concat(bv[k])) if (a && a.id) ids.add(a.id); if ("fills" in n && Array.isArray(n.fills)) for (const f of n.fills) if (f.boundVariables && f.boundVariables.color) ids.add(f.boundVariables.color.id); }
  const trows = [];
  for (const id of ids) { const v = await figma.variables.getVariableByIdAsync(id); if (!v || SKIP.test(v.name)) continue; let val = "–"; try { const r = v.resolveForConsumer(variants[0]); val = typeof r.value === "object" && "r" in r.value ? hexOf(r.value) : String(Math.round(Number(r.value) * 100) / 100); } catch (e) {} trows.push([v.name, val, (v.codeSyntax && v.codeSyntax.WEB) || "–"]); }
  trows.sort((a, b) => a[0].localeCompare(b[0]));
  const styles = new Set(); for (const t of local.findAll(n => n.type === "TEXT")) if (typeof t.textStyleId === "string" && t.textStyleId) styles.add(t.textStyleId);
  for (const s of styles) { const st = await figma.getStyleByIdAsync(s); if (st) trows.push([st.name, "Text style", "–"]); }
  const shown = trows.slice(0, 40); if (trows.length > 40) shown.push([`+${trows.length - 40} more`, "–", "See the variables panel"]);
  table(tk, ["Token", "Value", "Code"], shown.length ? shown : [["None bound", "–", "–"]], [420, 220, 424]);
  // 09 Reference audit
  table(section(doc, "09", "Reference audit", "Where it came from, what changed and why."), ["Reference", "Change", "Why"], [REF[D.r || 0]], [340, 340, 384]);
  // 10 AI usage rules
  bullets(section(doc, "10", "AI usage rules", "Rules for designers and agents choosing this component."), ai.concat(oMake ? ["In Make: " + oMake] : []));
  // 11 Changelog
  table(section(doc, "11", "Changelog", "Newest first."), ["Date", "Version", "Change"], [["1 Dec 2026", "Core 1.27.0", "Own page and full doc (11 sections)"]].concat(D.h || []), [180, 140, 744]);
  // Place the set beside the doc, remove the old card
  page.appendChild(local); local.x = W + 120; local.y = 0;
  if (card) card.remove();
  out.push([D.name, page.id, doc.id, Math.round(doc.height), trows.length, pick.length, card ? 1 : 0, anat.length]);
}
return out;
