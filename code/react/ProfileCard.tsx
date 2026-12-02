import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ProfileCardProps = {
  /** Figma: Type (variant) */
  type?: "person" | "company";
  /** Figma: Media (variant) */
  media?: "plain" | "cover";
};

/** One DS Profile card: a person or business at a glance: picture, name, one line of detail and one action. */
export function ProfileCard({ type = "person", media = "plain" }: ProfileCardProps) {
  return (
    <article style={{ ...card, padding: 0, overflow: "hidden" }}>
      {media === "cover" && <div aria-hidden style={{ position: "relative", overflow: "hidden", height: 88 }}><span aria-hidden className="one-gradient" /></div>}
      <div style={{ padding: "var(--space-inset-md)", ...stack("var(--space-stack-sm)"), marginTop: media === "cover" ? -40 : 0 }}>
        <span aria-hidden className="label-lg" style={{ width: 64, height: 64, borderRadius: type === "company" ? 16 : "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", boxShadow: "0 0 0 3px var(--color-surface-base)" }}>{type === "company" ? "SS" : "LW"}</span>
        <h3 className="label-lg" style={{ margin: 0 }}>{type === "company" ? "Seri Studio" : "Lim Wei Ling"}</h3>
        <span className="body-sm" style={muted}>{type === "company" ? "Hair salon · Sentul · 4.9 (320)" : "Senior stylist · 6 years"}</span>
        <a href="#" className="label-md" style={{ ...pill(true), width: "fit-content", textDecoration: "none" }}>{type === "company" ? "Book now" : "View profile"}</a>
      </div>
    </article>
  );
}
