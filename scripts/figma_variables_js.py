"""Generate idempotent Figma Plugin API scripts that sync the token build into DS · 00 Foundations.

Run after build_tokens.py: python3 scripts/figma_variables_js.py
Writes figma/js/10-sync-primitives-brand-system.js and figma/js/11-sync-theme-type-motion.js
Both update variables by name (never duplicate), so existing variable keys and component bindings survive.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "tokens")
OUT = os.path.join(ROOT, "figma", "js")
os.makedirs(OUT, exist_ok=True)
L = lambda n: json.load(open(os.path.join(T, n)))
palette, roles, brands = L("_resolved-palette.json"), L("_semantic-roles.json"), L("_brands.json")
typ, system, motion, space_desc = L("_type.json"), L("_system.json"), L("_motion.json"), L("_space-desc.json")
STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"]

COMMON = r"""
const __AF = await figma.listAvailableFontsAsync(); for (const f of __AF.filter(f => ["Geist","Inter","Geist Mono"].includes(f.fontName.family))) await figma.loadFontAsync(f.fontName);
function hex(h){h=h.replace('#','');return {r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255};}
const css = n => 'var(--' + n.replace(/\//g,'-') + ')';
const swift = n => n.split('/').map((p,i)=> i? p.charAt(0).toUpperCase()+p.slice(1):p).join('').replace(/-(\w)/g,(m,c)=>c.toUpperCase());
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const allVars = await figma.variables.getLocalVariablesAsync();
function coll(name, modes){
  let c = cols.find(x => x.name === name);
  if (!c) { c = figma.variables.createVariableCollection(name); cols.push(c); }
  modes.forEach((m, i) => { if (i < c.modes.length) { if (c.modes[i].name !== m) c.renameMode(c.modes[i].modeId, m); } else c.addMode(m); });
  return c;
}
function upsert(c, name, type){
  let v = allVars.find(x => x.variableCollectionId === c.id && x.name === name);
  if (!v) { v = figma.variables.createVariable(name, c, type); allVars.push(v); }
  v.setVariableCodeSyntax('WEB', css(name)); v.setVariableCodeSyntax('iOS', 'DS.' + swift(name)); v.setVariableCodeSyntax('ANDROID', 'ds_' + name.replace(/[\/-]/g,'_'));
  return v;
}
const find = (c, name) => allVars.find(x => x.variableCollectionId === c.id && x.name === name);
"""

prim_colors = [[f"color/{fam}/{s}", h] for fam, steps in palette.items() for s, h in steps.items()]
font_sizes = [12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64]
brand_rows = [[b, d["ramp"], d["accent"], d["display"], d["body"], d["expressive"], d["radius"], d["desc"], d["control"], d["roles"]] for b, d in brands.items()]
sys_rows = [[k, v["value"], v["desc"]] for k, v in system.items()]
deep_rows = [[k[len("deep-"):].capitalize(), v["$value"]] for k, v in L("brand.one.tokens.json")["gradient"].items() if k.startswith("deep-")]

js_a = COMMON + """
const PRIM = %s; const FS = %s; const BRANDS = %s; const STEPS = %s; const SYS = %s;
const prim = coll('Primitives', ['Value']); prim.hiddenFromPublishing = true; const pm = prim.modes[0].modeId;
let n = 0;
for (const [name, h] of PRIM) { const v = upsert(prim, name, 'COLOR'); v.setValueForMode(pm, hex(h)); v.scopes = []; n++; }
for (const s of FS) { const v = upsert(prim, 'font-size/' + s, 'FLOAT'); v.setValueForMode(pm, s); v.scopes = []; n++; }
// Brand collection: one mode per brand; Theme aliases into it.
const brand = coll('Brand', BRANDS.map(b => b[0]));
brand.hiddenFromPublishing = false;
const bvars = [];
for (const s of STEPS) for (const kind of ['brand', 'accent']) {
  const v = upsert(brand, kind + '/' + s, 'COLOR'); v.scopes = [];
  v.description = kind === 'brand' ? 'Brand ramp step ' + s + '. Use semantic Theme roles, not this.' : 'Brand accent ramp step ' + s + '.';
  BRANDS.forEach((b, i) => { const fam = kind === 'brand' ? b[1] : b[2]; const p = find(prim, 'color/' + fam + '/' + s); v.setValueForMode(brand.modes[i].modeId, { type: 'VARIABLE_ALIAS', id: p.id }); });
  bvars.push(v.name);
}
for (const [key, idx, desc] of [['font/display', 3, 'Display and heading typeface.'], ['font/body', 4, 'Body, label and data typeface.'], ['font/expressive', 5, 'Expressive level only: posters, campaigns, merch.'], ['font/mono', -1, 'Code and token names.']]) {
  const v = upsert(brand, key, 'STRING'); v.scopes = ['FONT_FAMILY']; v.description = desc;
  BRANDS.forEach((b, i) => v.setValueForMode(brand.modes[i].modeId, idx < 0 ? 'Geist Mono' : b[idx]));
}
for (const rn of Object.keys(BRANDS[0][9])) for (const [ti, th] of ['light', 'dark', 'high-contrast'].entries()) {
  const v = upsert(brand, 'role/' + rn + '/' + th, 'COLOR'); v.scopes = []; v.description = 'Brand role ' + rn + ' for the ' + th + ' theme. Theme aliases this; do not apply directly.';
  BRANDS.forEach((b, i) => { const [fam, step] = b[9][rn][ti].split('.'); const p = find(prim, 'color/' + fam + '/' + step); v.setValueForMode(brand.modes[i].modeId, { type: 'VARIABLE_ALIAS', id: p.id }); });
}
{ const v = upsert(brand, 'radius/control', 'FLOAT'); v.scopes = ['CORNER_RADIUS']; v.description = 'Button and chip radius. One uses pills (9999).';
  BRANDS.forEach((b, i) => v.setValueForMode(brand.modes[i].modeId, b[8])); }
{ const v = upsert(brand, 'radius/personality', 'FLOAT'); v.scopes = ['CORNER_RADIUS']; v.description = 'Brand corner personality for hero cards and marketing surfaces.';
  BRANDS.forEach((b, i) => v.setValueForMode(brand.modes[i].modeId, b[6])); }
// System collection
const sys = coll('System', ['Value']); const sm = sys.modes[0].modeId;
for (const [name, val, desc] of SYS) {
  const v = upsert(sys, name, 'FLOAT'); v.setValueForMode(sm, name.startsWith('opacity') ? Math.round(val * 100) : val); v.description = (desc || '') + (name.startsWith('opacity') ? ' Figma opacity variables use 0 to 100; CSS uses 0 to 1.' : '');
  v.scopes = name.startsWith('opacity') ? ['OPACITY'] : name.startsWith('border-width') ? ['STROKE_FLOAT'] : name.startsWith('size/') ? ['WIDTH_HEIGHT'] : name.startsWith('shadow/') ? ['EFFECT_FLOAT'] : [];
}
// Gradient stops (v1.2): decorative art only, aliasing primitives
for (const [key, fam, step] of [['gradient/ember', 'ember', 400], ['gradient/ember-soft', 'ember', 200], ['gradient/lilac', 'lilac', 300], ['gradient/lilac-soft', 'lilac', 100], ['gradient/stone', 'neutral', 100], ['gradient/white', 'neutral', 50]]) {
  const v = upsert(brand, key, 'COLOR'); v.scopes = ['FRAME_FILL', 'SHAPE_FILL'];
  v.description = 'Gradient stop for decorative brand art (glows, hero visuals). Never for text or UI state.';
  BRANDS.forEach((b, i) => { const f = fam === 'neutral' ? b[1] : fam; const p = find(prim, 'color/' + f + '/' + step); if (p) v.setValueForMode(brand.modes[i].modeId, { type: 'VARIABLE_ALIAS', id: p.id }); });
}
// Deep gradient bases (Foundations 1.18): the saturated base of each Gradient Deep tone, same value in every theme
for (const [tone, value] of %s) {
  const v = upsert(brand, 'gradient/deep-' + tone.toLowerCase(), 'COLOR'); v.scopes = ['FRAME_FILL', 'SHAPE_FILL'];
  v.description = 'Base colour of the ' + tone + ' Deep tone of the Gradient component (decorative brand art under the glows and grain). Same in every theme. Never for text or UI state.';
  brand.modes.forEach(m => v.setValueForMode(m.modeId, hex(value)));
}
return { primitives: n, brandModes: brand.modes.map(m => m.name), brandVars: bvars.length + 16, system: SYS.length };
""" % (json.dumps(prim_colors), json.dumps(font_sizes), json.dumps(brand_rows), json.dumps(STEPS), json.dumps(sys_rows), json.dumps(deep_rows))

role_rows = [[r, s["light"], s["dark"], s["high-contrast"], s["scopes"], s["description"]] for r, s in roles.items()]
type_rows = [[k, v["font"], v["weight"], v["size"], v["lh"], v["sizeL"], v["lhL"], v["tracking"], v["desc"]] for k, v in typ.items()]
mot_rows = []
for intent, desc in motion["desc"].items():
    mot_rows.append([intent, desc, [motion["intents"][m][intent][0] for m in ["standard", "expressive", "reduced"]]])
spring_rows = [[k, [motion["springs"][m][k] for m in ["standard", "expressive", "reduced"]]] for k in motion["springs"]["standard"]]

def _flat(d, p=""):
    for k, v in d.items():
        if k.startswith("$"):
            continue
        if isinstance(v, dict) and "$value" in v:
            yield p + k, v["$value"]
        elif isinstance(v, dict):
            yield from _flat(v, p + k + "/")
# Space values: alias the primitive when it exists ({space.8} -> space/8), otherwise the raw number.
space_rows = []
for n, val in _flat(L("space.tokens.json")):
    if isinstance(val, str) and val.startswith("{"):
        prim_name = val.strip("{}").replace(".", "/")
        raw = 9999 if prim_name.endswith("/full") else float(prim_name.split("/")[-1])
        space_rows.append([n, prim_name, raw])
    else:
        space_rows.append([n, None, float(str(val).replace("px", ""))])
dens = {m: dict(_flat(L(f"density.{m}.tokens.json"))) for m in ("comfortable", "compact")}
density_rows = [[n, float(str(dens["comfortable"][n]).replace("px", "")), float(str(dens["compact"][n]).replace("px", ""))] for n in dens["comfortable"]]
_prim_all = L("primitives.tokens.json")
_ease = {k: v["$value"] for k, v in _prim_all["easing"].items()}
_fmt = lambda b: "cubic-bezier(" + ", ".join(("%g" % x) for x in b) + ")"
easing_rows = [[intent, [_fmt(_ease[motion["intents"][m][intent][1]]) for m in ["standard", "expressive", "reduced"]]] for intent in motion["desc"]]

js_b = COMMON + """
const ROLES = %s; const TYPE = %s; const MOT = %s; const SPR = %s; const SPACE = %s; const SPV = %s; const DNV = %s; const EAS = %s;
const prim = cols.find(c => c.name === 'Primitives'); const brand = cols.find(c => c.name === 'Brand');
const theme = coll('Theme', ['Light', 'Dark', 'High contrast']);
const TH = ['light', 'dark', 'high-contrast'];
const target = (p, i) => { const [fam, step] = p.split('.'); return fam === 'role' ? find(brand, 'role/' + step + '/' + TH[i]) : fam === 'brand' ? find(brand, 'brand/' + step) : find(prim, 'color/' + fam + '/' + step); };
let roles = 0;
for (const [role, l, d, h, scopes, desc] of ROLES) {
  const v = upsert(theme, 'color/' + role, 'COLOR'); v.scopes = scopes; v.description = desc;
  [l, d, h].forEach((p, i) => { const t = target(p, i); if (!t) throw new Error('missing ' + p); v.setValueForMode(theme.modes[i].modeId, { type: 'VARIABLE_ALIAS', id: t.id }); });
  roles++;
}
// Typography sizes with a Large text mode; families alias the Brand fonts.
const ty = coll('Typography', ['Default', 'Large text']);
for (const [old, key] of [['font-family/sans', 'font/body'], ['font-family/mono', 'font/mono']]) {
  const v = find(ty, old); if (v) { v.setValueForMode(ty.modes[0].modeId, { type: 'VARIABLE_ALIAS', id: find(brand, key).id }); v.setValueForMode(ty.modes[1].modeId, { type: 'VARIABLE_ALIAS', id: find(brand, key).id }); v.description = 'Alias of Brand ' + key + '. Kept for backward compatibility.'; v.scopes = ['FONT_FAMILY']; }
}
const fontsNeeded = new Set();
const WEIGHT = { Thin: 100, ExtraLight: 200, Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
for (const [name, fam, wt, fs, lh, fsl, lhl, tr, desc] of TYPE) {
  const s = upsert(ty, 'size/' + name, 'FLOAT'); s.scopes = ['FONT_SIZE']; s.description = desc;
  s.setValueForMode(ty.modes[0].modeId, fs); s.setValueForMode(ty.modes[1].modeId, fsl);
  const h = upsert(ty, 'line-height/' + name, 'FLOAT'); h.scopes = ['LINE_HEIGHT']; h.description = 'Line height for ' + name + '.';
  h.setValueForMode(ty.modes[0].modeId, lh); h.setValueForMode(ty.modes[1].modeId, lhl);
  const w = upsert(ty, 'weight/' + name, 'FLOAT'); w.scopes = ['FONT_WEIGHT']; w.description = 'Font weight for ' + name + ' (' + wt + ').';
  [0, 1].forEach(i => w.setValueForMode(ty.modes[i].modeId, WEIGHT[wt] || 400));
  const t = upsert(ty, 'letter-spacing/' + name, 'FLOAT'); t.scopes = ['LETTER_SPACING']; t.description = 'Letter spacing for ' + name + ' in px (' + tr + '%% of the size).';
  t.setValueForMode(ty.modes[0].modeId, Math.round(fs * tr) / 100); t.setValueForMode(ty.modes[1].modeId, Math.round(fsl * tr) / 100);
}
// Text styles: fonts from the One brand mode; size, line height and family bound to variables.
const FAM = { display: 'Geist', body: 'Inter', expressive: 'Geist', mono: 'Geist Mono' };
const STYLE_FIX = { 'Inter': { 'SemiBold': 'Semi Bold', 'ExtraLight': 'Extra Light' }, 'Geist': {}, 'Geist Mono': {} };
const styles = await figma.getLocalTextStylesAsync();
let st = 0;
for (const [name, fam, wt, fs, lh, fsl, lhl, tr, desc] of TYPE) {
  const family = FAM[fam]; const style = (STYLE_FIX[family] || {})[wt] || wt;
  await figma.loadFontAsync({ family, style });
  let s = styles.find(x => x.name === name); if (!s) { s = figma.createTextStyle(); s.name = name; }
  await figma.loadFontAsync(s.fontName);
  s.fontName = { family, style }; s.fontSize = fs; s.lineHeight = { unit: 'PIXELS', value: lh }; s.letterSpacing = { unit: 'PERCENT', value: tr };
  s.textCase = 'ORIGINAL';
  if (name.startsWith('numeric')) s.description = desc + ' Turn on tabular figures (tnum) in code.'; else s.description = desc;
  s.setBoundVariable('fontSize', find(ty, 'size/' + name)); s.setBoundVariable('lineHeight', find(ty, 'line-height/' + name));
  s.setBoundVariable('fontFamily', find(brand, 'font/' + fam));
  s.setBoundVariable('fontWeight', find(ty, 'weight/' + name)); s.setBoundVariable('letterSpacing', find(ty, 'letter-spacing/' + name));
  st++;
}
// Motion: descriptions, Reduced ai-thinking, springs.
const mo = coll('Motion', ['Standard', 'Expressive', 'Reduced']);
for (const [intent, desc, durs] of MOT) {
  const d = find(mo, 'motion/' + intent + '/duration'); if (d) { d.description = desc; d.scopes = []; durs.forEach((ms, i) => { const p = find(prim, 'duration/' + ms); d.setValueForMode(mo.modes[i].modeId, p ? { type: 'VARIABLE_ALIAS', id: p.id } : ms); }); }
  const e = find(mo, 'motion/' + intent + '/easing'); if (e) { e.description = 'Easing for ' + intent + '. Cubic-bezier as text for code export.'; const er = EAS.find(r => r[0] === intent); if (er) er[1].forEach((x, i) => e.setValueForMode(mo.modes[i].modeId, x)); }
}
for (const [key, modes] of SPR) {
  for (const [part, idx] of [['stiffness', 0], ['damping', 1]]) {
    const v = upsert(mo, 'motion/spring/' + key + '/' + part, 'FLOAT'); v.scopes = [];
    v.description = 'Spring ' + key + ' ' + part + (part === 'damping' ? ' ratio (1 = no bounce).' : '. Mass 1.') + ' Material 3 Expressive model: spatial = position/size, effects = opacity/colour.';
    modes.forEach((m, i) => v.setValueForMode(mo.modes[i].modeId, m[idx]));
  }
}
// Descriptions for Space and Density
const sp = cols.find(c => c.name === 'Space'); let sd = 0;
for (const v of allVars.filter(x => sp && x.variableCollectionId === sp.id)) { const g = v.name.split('/')[1]; v.description = (SPACE[g] || (v.name.startsWith('radius') ? 'Corner radius.' : '')) + ' ' + v.name.split('/').pop().toUpperCase() + ' step.'; sd++; }
const de = cols.find(c => c.name === 'Density');
for (const v of allVars.filter(x => de && x.variableCollectionId === de.id)) { v.description = v.name.startsWith('size') ? 'Control height. Compact for data-heavy screens.' : 'Density-aware spacing.'; sd++; }
// Space and Density values from tokens/space.tokens.json and density.*.tokens.json (aliases to Primitives where they exist).
for (const [n, pn, raw] of SPV) { if (!sp) break; const v = upsert(sp, n, 'FLOAT'); const p = pn && find(prim, pn); v.setValueForMode(sp.modes[0].modeId, p ? { type: 'VARIABLE_ALIAS', id: p.id } : raw); v.scopes = n.startsWith('radius') ? ['CORNER_RADIUS'] : ['GAP']; if (!v.description) v.description = 'Spacing step.'; v.setVariableCodeSyntax('WEB', 'var(--' + n.replace(/\\//g, '-') + ')'); v.setVariableCodeSyntax('iOS', 'DS.' + n.split(/[\\/-]/).map((w, i) => i ? w[0].toUpperCase() + w.slice(1) : w).join('')); v.setVariableCodeSyntax('ANDROID', 'ds_' + n.replace(/[\\/-]/g, '_')); }
for (const [n, comf, comp] of DNV) { if (!de) break; const v = upsert(de, n, 'FLOAT'); de.modes.forEach(m => v.setValueForMode(m.modeId, m.name === 'Compact' ? comp : comf)); v.scopes = n.startsWith('size') ? ['WIDTH_HEIGHT'] : ['GAP']; v.setVariableCodeSyntax('WEB', 'var(--' + n.replace(/\\//g, '-') + ')'); v.setVariableCodeSyntax('iOS', 'DS.' + n.split(/[\\/-]/).map((w, i) => i ? w[0].toUpperCase() + w.slice(1) : w).join('')); v.setVariableCodeSyntax('ANDROID', 'ds_' + n.replace(/[\\/-]/g, '_')); }
// elevation/0 had no effect and blocked publishing: give it an explicit flat effect.
const es = (await figma.getLocalEffectStylesAsync()).find(x => x.name === 'elevation/0');
if (es) { es.effects = [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0 }, offset: { x: 0, y: 0 }, radius: 0, spread: 0, visible: true, blendMode: 'NORMAL' }]; es.description = 'Flat. No shadow. Use for resting cards on sunken backgrounds.'; }
// v1.2: focus halo colour + effect style, avatar overlap gaps
const th = cols.find(c => c.name === 'Theme');
const halo = upsert(th, 'color/focus/halo', 'COLOR'); halo.scopes = ['EFFECT_COLOR'];
halo.description = 'Soft halo behind a focused field (paired with the 1 px field/border-focus edge).';
const HALO = { 'Light': { r: 4/255, g: 71/255, b: 1, a: 0.16 }, 'Dark': { r: 165/255, g: 194/255, b: 254/255, a: 0.28 }, 'High contrast': { r: 0, g: 0, b: 0, a: 0.6 } };
for (const m of th.modes) halo.setValueForMode(m.modeId, HALO[m.name]);
let fh = (await figma.getLocalEffectStylesAsync()).find(x => x.name === 'focus/halo'); if (!fh) { fh = figma.createEffectStyle(); fh.name = 'focus/halo'; }
fh.effects = [figma.variables.setBoundVariableForEffect({ type: 'DROP_SHADOW', color: { r: 0.016, g: 0.278, b: 1, a: 0.16 }, offset: { x: 0, y: 0 }, radius: 0, spread: 4, visible: true, blendMode: 'NORMAL', showShadowBehindNode: false }, 'color', halo)];
fh.description = 'Focus halo for inputs: 4 px spread in color/focus/halo. Use with the border/focus stroke.';
// v1.3: shadow colours are Theme tokens; elevation styles bind them.
const sysc = cols.find(c => c.name === 'System');
const SH = { 'ring': [0.125, 0.12, 1.0, 'Hairline ring of elevation/1 (0.5 px spread).'], 'ring-soft': [0.08, 0.08, 0.6, 'Hairline ring of elevation/2 to 4.'], 'ambient': [0.04, 0.30, 0.20, 'Close, soft shadow of elevation/1.'], 'soft': [0.06, 0.40, 0.25, 'Diffuse shadow of elevation/2.'], 'key': [0.10, 0.50, 0.30, 'Main shadow of elevation/3 and the upward shadow of elevation/4.'], 'deep': [0.14, 0.60, 0.40, 'Long drop shadow of elevation/4 (bottom sheets, drawers).'] };
const shv = {};
for (const [k, [l, d, h, desc]] of Object.entries(SH)) { const v = upsert(th, 'color/shadow/' + k, 'COLOR'); v.scopes = ['EFFECT_COLOR']; v.description = desc; const white = k.startsWith('ring');
  for (const m of th.modes) { const a = m.name === 'Light' ? l : m.name === 'Dark' ? d : h; const w = m.name === 'Dark' && white ? 1 : 0; v.setValueForMode(m.modeId, { r: w, g: w, b: w, a }); } shv[k] = v; }
const EL = { 'elevation/1': [['ring', 0, 0, 0, 0.5], ['ambient', 0, 1, 1, 0], ['ambient', 0, 2, 4, 0]], 'elevation/2': [['ring-soft', 0, 0, 0, 0.5], ['soft', 0, 4, 12, 0], ['soft', 0, 12, 32, 0]], 'elevation/3': [['ring-soft', 0, 0, 0, 0.5], ['key', 0, 16, 40, 0], ['key', 0, 32, 80, 0]], 'elevation/4': [['ring-soft', 0, 0, 0, 0.5], ['key', 0, -8, 32, 0], ['deep', 0, 24, 96, 0]] };
for (const [name, layers] of Object.entries(EL)) { const st = (await figma.getLocalEffectStylesAsync()).find(x => x.name === name); if (!st) continue;
  const key = name.replace('/', '-');
  st.effects = layers.map(([k, x, y, r, sp], i) => { let e = figma.variables.setBoundVariableForEffect({ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: SH[k][0] }, offset: { x, y }, radius: r, spread: sp, visible: true, blendMode: 'NORMAL', showShadowBehindNode: false }, 'color', shv[k]);
    for (const [field, part] of [['offsetX', 'x'], ['offsetY', 'y'], ['radius', 'blur'], ['spread', 'spread']]) { const gv = find(sysc, 'shadow/' + key + '/layer-' + (i + 1) + '/' + part); if (gv) e = figma.variables.setBoundVariableForEffect(e, field, gv); }
    return e; }); }
// focus/halo spread and elevation/0 colour are tokens too.
{ let e = fh.effects[0]; for (const [field, part] of [['offsetX', 'x'], ['offsetY', 'y'], ['radius', 'blur'], ['spread', 'spread']]) { const gv = find(sysc, 'shadow/focus-halo/layer-1/' + part); if (gv) e = figma.variables.setBoundVariableForEffect(e, field, gv); } fh.effects = [e]; }
{ const none = upsert(th, 'color/shadow/none', 'COLOR'); none.scopes = ['EFFECT_COLOR']; none.description = 'Fully transparent shadow colour for elevation/0 (flat).'; for (const m of th.modes) none.setValueForMode(m.modeId, { r: 0, g: 0, b: 0, a: 0 });
  const e0 = (await figma.getLocalEffectStylesAsync()).find(x => x.name === 'elevation/0'); if (e0) e0.effects = [figma.variables.setBoundVariableForEffect({ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0 }, offset: { x: 0, y: 0 }, radius: 0, spread: 0, visible: true, blendMode: 'NORMAL', showShadowBehindNode: false }, 'color', none)]; }
for (const [k, val] of [['space/overlap/xs', -4], ['space/overlap/sm', -8], ['space/overlap/md', -12]]) { const v = upsert(sp, k, 'FLOAT'); v.setValueForMode(sp.modes[0].modeId, val); v.scopes = ['GAP']; v.description = 'Negative gap for overlapping avatars and stacked chips.'; }
return { roles, textStyles: st, springs: SPR.length * 2, described: sd };
""" % (json.dumps(role_rows), json.dumps(type_rows), json.dumps(mot_rows), json.dumps(spring_rows), json.dumps(space_desc), json.dumps(space_rows), json.dumps(density_rows), json.dumps(easing_rows))

open(os.path.join(OUT, "10-sync-primitives-brand-system.js"), "w").write(js_a)
open(os.path.join(OUT, "11-sync-theme-type-motion.js"), "w").write(js_b)
print(len(js_a), len(js_b))
