import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type TreeViewProps = {
  /** Figma: State (variant) */
  state?: "collapsed" | "expanded" | "filtered";
  /** Figma: Selection (variant) */
  selection?: "none" | "selected";
  /** Figma: Root label (text) */
  rootLabel?: string;
  /** Figma: Expand icon (swap) */
  expandIcon?: React.ReactNode;
  /** Figma: Folder icon (swap) */
  folderIcon?: React.ReactNode;
  /** Figma: Items (slot) */
  items?: React.ReactNode;
  /** Figma: Results (text) */
  results?: string;
};

/** One DS Tree view: expandable hierarchy (ARIA tree): Right expands, Left collapses, Enter toggles. Up to 5 levels. */
export function TreeView({ state = "collapsed", selection = "none", rootLabel = "Services", expandIcon, folderIcon, items, results = "3 matches" }: TreeViewProps) {
  const [open, setOpen] = React.useState(state !== "collapsed");
  return (
    <div style={stack("var(--space-stack-xs)")}>
      <ul role="tree" aria-label={rootLabel} style={{ listStyle: "none", margin: 0, padding: 0 }}>
        <li role="treeitem" aria-expanded={open} aria-selected={selection === "selected"} tabIndex={0} onClick={() => setOpen(!open)} onKeyDown={(e) => { if (e.key === "ArrowRight") setOpen(true); if (e.key === "ArrowLeft") setOpen(false); if (e.key === "Enter") setOpen(!open); }} className="body-md" style={{ padding: "6px 8px", borderRadius: "var(--radius-sm)", cursor: "pointer" }}>
          <span aria-hidden>{expandIcon ?? (open ? "▾" : "▸")} {folderIcon}</span> {rootLabel}
          {open && <ul role="group" style={{ listStyle: "none", margin: 0, paddingLeft: 20 }}>{items ?? ["Haircut", "Colour", "Treatments"].map((l) => <li key={l} role="treeitem" aria-selected={false} className="body-md" style={{ padding: "6px 8px" }}>{l}</li>)}</ul>}
        </li>
      </ul>
      {state === "filtered" && <span aria-live="polite" className="body-sm" style={muted}>{results}</span>}
    </div>
  );
}
