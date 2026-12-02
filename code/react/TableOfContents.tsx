import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type TableOfContentsProps = {
  /** Figma: State (variant) */
  state?: "expanded" | "collapsed";
};

/** One DS Table of contents: lets readers jump to the part of a long page they came for; near the top, collapsible on mobile. */
export function TableOfContents({ state = "expanded" }: TableOfContentsProps) {
  const [open, setOpen] = React.useState(state !== "collapsed");
  return (
    <nav aria-label="Contents" style={{ ...stone, ...stack("var(--space-stack-sm)") }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="label-md" style={{ ...btnReset, textAlign: "left", display: "flex", justifyContent: "space-between", minHeight: 32 }}>On this page <span aria-hidden>{open ? "−" : "+"}</span></button>
      {open && <ol style={{ margin: 0, paddingLeft: 20, ...stack("var(--space-stack-xs)") }} className="body-sm">{["What a booking page needs", "Deposits that people accept", "Reminders that work"].map((l, i) => <li key={l}><a href={`#s${i}`} aria-current={i === 0 ? "location" : undefined} style={{ color: "inherit" }}>{l}</a></li>)}</ol>}
    </nav>
  );
}
