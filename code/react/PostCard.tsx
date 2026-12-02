import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type PostCardProps = {
  /** Figma: Type (variant) */
  type?: "featured" | "row" | "related";
};

/** One DS Post card: one article in a list; the title is the link, the image is decorative. */
export function PostCard({ type = "featured" }: PostCardProps) {
  return (
    <article style={{ display: type === "row" ? "grid" : "flex", flexDirection: "column", gridTemplateColumns: type === "row" ? "120px minmax(0, 1fr)" : undefined, gap: 12 }}>
      <div aria-hidden className="one-media-placeholder" data-label="Article image" style={{ aspectRatio: type === "featured" ? "16 / 9" : "4 / 3", borderRadius: "var(--radius-md)" }} />
      <div style={stack("6px")}><span className="label-xs" style={muted}>Guides · 4 min read</span>
        <h3 className={type === "featured" ? "heading-sm" : "label-lg"} style={{ margin: 0 }}><a href="#" style={{ color: "inherit", textDecoration: "none" }}>Five reminders that stop no-shows</a></h3>
        {type === "featured" && <p className="body-sm" style={{ margin: 0, ...muted }}>What we learned from 40,000 bookings at Malaysian salons.</p>}</div>
    </article>
  );
}
