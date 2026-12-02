import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ProjectCardProps = {
  /** Figma: Type (variant) */
  type?: "grid" | "case-study" | "featured" | "editorial";
};

/** One DS Project card: one piece of work in a portfolio: picture, title, discipline and year; case studies add the outcome. */
export function ProjectCard({ type = "grid" }: ProjectCardProps) {
  return (
    <article style={{ ...stack("var(--space-stack-sm)"), display: type === "case-study" ? "grid" : "flex", gridTemplateColumns: type === "case-study" ? "minmax(0, 1fr) minmax(0, 1fr)" : undefined, gap: 16 }}>
      <a href="#" aria-label="Seri Studio booking app, view project" style={{ position: "relative", overflow: "hidden", display: "block", aspectRatio: type === "featured" ? "16 / 9" : type === "editorial" ? "3 / 4" : "4 / 3", borderRadius: "var(--radius-lg)" }}><span aria-hidden className="one-gradient" /></a>
      <div style={stack("6px")}><span className="label-xs" style={muted}>Product design · 2026</span><h3 className={type === "featured" ? "heading-sm" : "label-lg"} style={{ margin: 0 }}>Seri Studio booking app</h3>
        {type !== "grid" && <p className="body-sm" style={{ margin: 0, ...muted }}>A booking flow that cut no-shows by half for 1,200 salons.</p>}</div>
    </article>
  );
}
