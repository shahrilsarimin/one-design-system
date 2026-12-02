import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type InlineCTAProps = {
  /** Figma: Type (variant) */
  type?: "strip" | "boxed" | "related";
};

/** One DS Inline CTA: one call to action inside content, short, with a single link that says where it goes. */
export function InlineCTA({ type = "strip" }: InlineCTAProps) {
  return (
    <aside aria-label="Try Seri Studio" style={{ ...(type === "boxed" ? stone : type === "related" ? card : { borderBlock: "1px solid var(--color-border-subtle)", padding: "16px 0" }), ...row, justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
      <span style={stack("2px")}><span className="label-lg">{type === "related" ? "Related: Set up deposits" : "Stop no-shows this week"}</span>{type !== "strip" && <span className="body-sm" style={muted}>Free for 30 days. No card needed.</span>}</span>
      <a href="#" className="label-md" style={{ ...pill(type !== "related"), textDecoration: "none" }}>{type === "related" ? "Read guide" : "Start free"}</a>
    </aside>
  );
}
