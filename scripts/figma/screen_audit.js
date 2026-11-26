// Screen audit for phone frames (read-only). Run with the Figma use_figma tool.
// Set BOARDS to the node IDs of the frames that hold your screens. A screen is any
// frame named "<n.n> · <name>" with a "Content" frame (and optionally "Footer").
// Uses top-level await and return: paste it into use_figma as is (it is not a Node script).
// Returns counts and the screens that fail each check. Used by skills/ds-audit-file.
const BOARDS = ["<board-id>"];
const MAX_FREE = 200; // px of free space allowed above the footer
const HUG = new Set(["Badge", "Status pill", "Confidence indicator", "Countdown", "Avatar", "Icon button", "Tag", "Link", "Persona", "Contextual help", "Toast", "Filter chip", "Quick action", "Keypad key", "Illustration/glass/check", "Illustration/glass/link"]); // glass illustrations are a fixed 72 px signature moment (DEC-19)
const CHROME_OK = /Top app bar|Bottom navigation|Camera viewfinder|Gradient|Status Bar|Home Indicator/;

figma.skipInvisibleInstanceChildren = true;
const res = { screens: 0, noStatusBar: [], noBottomChrome: [], tooMuchSpace: [], overflow: [], notFullWidth: [], squareCards: [], rawFills: 0, textNotBound: 0, textNoStyle: 0, freeSpace: {} };
const insideInstance = (n, root) => { for (let p = n.parent; p && p !== root; p = p.parent) if (p.type === "INSTANCE") return true; return false; };
const setName = (mc) => (mc.parent && mc.parent.type === "COMPONENT_SET" ? mc.parent.name : mc.name);
const radius = (n) => (n.cornerRadius === figma.mixed ? n.topLeftRadius : n.cornerRadius);
const solid = (n) => (Array.isArray(n.fills) ? n.fills.filter((f) => f.visible !== false && f.type === "SOLID") : []);

for (const id of BOARDS) {
  const board = await figma.getNodeByIdAsync(id);
  for (const s of board.findAll((n) => n.type === "FRAME" && /^\d+\.\d+ · /.test(n.name))) {
    res.screens++;
    const sid = s.name.split(" · ")[0];
    if (!s.children.find((n) => /status bar/i.test(n.name))) res.noStatusBar.push(sid);
    const hasNav = s.findOne((n) => n.type === "INSTANCE" && n.name.startsWith("Bottom navigation"));
    if (!hasNav && !s.children.find((n) => /home indicator/i.test(n.name))) res.noBottomChrome.push(sid);
    const c = s.children.find((n) => n.name.startsWith("Content"));
    if (c && !c.name.includes("full bleed") && c.primaryAxisAlignItems !== "SPACE_BETWEEN") {
      const vis = c.children.filter((x) => x.visible && x.layoutPositioning !== "ABSOLUTE");
      let used = c.paddingTop + c.paddingBottom + c.itemSpacing * Math.max(0, vis.length - 1);
      for (const x of vis) used += x.height;
      const free = Math.round(c.height - used);
      const bucket = free < 0 ? "overflow" : free < 100 ? "<100" : free < 150 ? "100-150" : free <= MAX_FREE ? "150-200" : ">200";
      res.freeSpace[bucket] = (res.freeSpace[bucket] || 0) + 1;
      if (free < 0) res.overflow.push(`${sid} ${free}`);
      if (free > MAX_FREE) res.tooMuchSpace.push(`${sid} ${free}`);
    }
    for (const n of s.findAll(() => true)) {
      if (insideInstance(n, s)) continue;
      if (n.type === "INSTANCE") {
        const mc = await n.getMainComponentAsync();
        const name = setName(mc);
        const par = n.parent;
        if (par && par.layoutMode === "VERTICAL" && n.layoutPositioning !== "ABSOLUTE" && !HUG.has(name) && n.layoutSizingHorizontal !== "FILL" && mc.remote) {
          const inner = par.width - par.paddingLeft - par.paddingRight;
          if (n.width < inner - 1) res.notFullWidth.push(`${sid} ${name}`);
        }
        const clippedByRoundParent = par && par.clipsContent && radius(par) > 0;
        if (solid(n).length && radius(n) === 0 && n.width > 200 && n.height > 40 && !clippedByRoundParent && !CHROME_OK.test(name)) res.squareCards.push(`${sid} ${name}`);
      } else if (n.type === "FRAME" && n !== s) {
        if (solid(n).length) {
          const bound = n.boundVariables && n.boundVariables.fills;
          if (!bound || !bound.length) res.rawFills++;
          if (radius(n) === 0 && n.width > 200 && n.height > 40 && !/^(Content|Footer)/.test(n.name)) res.squareCards.push(`${sid} frame ${n.name}`);
        }
      } else if (n.type === "TEXT") {
        if (!n.textStyleId) res.textNoStyle++;
        for (const seg of n.getStyledTextSegments(["fills"])) {
          const f = seg.fills[0];
          if (!f || !f.boundVariables || !f.boundVariables.color) { res.textNotBound++; break; }
        }
      }
    }
  }
}
return res;
