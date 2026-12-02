import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ListCardProps = {
  /** Figma: Type (variant) */
  type?: "people" | "items" | "progress" | "ranked" | "activity";
  /** Figma: Tone (variant) */
  tone?: "default" | "inverse";
  /** Figma: Show header link (boolean) */
  showHeaderLink?: boolean;
};

/** One DS List card: a short titled list on a dashboard (people, items, progress, ranked, activity), up to 5 rows with a View all link. */
export function ListCard({ type = "people", tone = "default", showHeaderLink = true }: ListCardProps) {
  const id = React.useId(); const heading = { people: "Top stylists", items: "Popular services", progress: "Monthly goals", ranked: "Best sellers", activity: "Recent activity" }[type ?? "people"];
  const rows = [["Lim Wei Ling", "42 bookings"], ["Muthu Kumar", "35 bookings"], ["Sarah Tan", "28 bookings"]];
  return (
    <section aria-labelledby={id} style={{ ...card, ...stack("var(--space-stack-sm)"), background: tone === "inverse" ? "var(--color-surface-inverse)" : card.background, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{heading}</h2>{showHeaderLink && <a href="#" className="label-sm" style={{ color: "inherit" }}>View all<span className="one-sr-only"> {heading}</span></a>}</div>
      <ol style={{ listStyle: type === "ranked" ? "decimal" : "none", margin: 0, paddingLeft: type === "ranked" ? 20 : 0, ...stack("8px") }}>{rows.map((r, i) => <li key={r[0]} className="body-sm" style={{ ...row, justifyContent: "space-between", display: type === "ranked" ? "list-item" : "flex" }}>
        {type === "people" && <span aria-hidden className="label-xs" style={{ width: 28, height: 28, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", color: "var(--color-text-primary)" }}>{r[0].slice(0, 1)}</span>}
        <span style={{ flex: 1 }}>{r[0]}</span>{type === "progress" ? <progress aria-label={r[0]} value={80 - i * 20} max={100} style={{ width: 80 }} /> : <span style={{ opacity: 0.7 }}>{r[1]}</span>}</li>)}</ol>
    </section>
  );
}
