import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type ToolbarProps = {
  /** Figma: Type (variant) */
  type?: "formatting" | "compact";
  /** Figma: Show dividers (boolean) */
  showDividers?: boolean;
  /** Figma: Bold icon (swap) */
  boldIcon?: React.ReactNode;
  /** Figma: Italic icon (swap) */
  italicIcon?: React.ReactNode;
  /** Figma: List icon (swap) */
  listIcon?: React.ReactNode;
  /** Figma: Link icon (swap) */
  linkIcon?: React.ReactNode;
  /** Figma: Tools (slot) */
  tools?: React.ReactNode;
};

/** One DS Toolbar: grouped tools (ARIA toolbar): one Tab stop, arrow keys move between tools, toggles use aria-pressed, every icon tool is named. */
export function Toolbar({ type = "formatting", showDividers = true, boldIcon, italicIcon, listIcon, linkIcon, tools }: ToolbarProps) {
  const [on, setOn] = React.useState<string[]>([]);
  return (
    <div role="toolbar" aria-label={type === "formatting" ? "Formatting" : "Tools"} onKeyDown={(e) => { const b = Array.from(e.currentTarget.querySelectorAll("button")); const i = b.indexOf(document.activeElement as HTMLButtonElement); if (e.key === "ArrowRight") b[(i + 1) % b.length]?.focus(); if (e.key === "ArrowLeft") b[(i - 1 + b.length) % b.length]?.focus(); }}
      style={{ ...row, gap: 2, padding: 4, ...card, width: "fit-content" }}>
      {tools ?? ([[boldIcon, "Bold"], [italicIcon, "Italic"], [listIcon, "Bulleted list"], [linkIcon, "Link"]] as [React.ReactNode, string][]).map(([ic, l], i) => <React.Fragment key={l}>{showDividers && i === 2 && <span aria-hidden style={{ width: 1, height: 20, background: "var(--color-border-subtle)" }} />}
        <button type="button" aria-label={l} aria-pressed={on.includes(l)} tabIndex={i === 0 ? 0 : -1} onClick={() => setOn(on.includes(l) ? on.filter((x) => x !== l) : [...on, l])} style={{ ...btnReset, width: 36, height: 36, borderRadius: "var(--radius-sm)", display: "grid", placeItems: "center", background: on.includes(l) ? "var(--color-surface-sunken)" : "transparent" }}><span aria-hidden style={{ display: "flex" }}>{ic ?? l[0]}</span></button></React.Fragment>)}
    </div>
  );
}
