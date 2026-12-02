import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type PersonaProps = {
  /** Figma: Size (variant) */
  size?: "small" | "medium" | "large";
  /** Figma: Name (text) */
  name?: string;
  /** Figma: Detail (text) */
  detail?: string;
  /** Figma: Show detail (boolean) */
  showDetail?: boolean;
};

/** One DS Persona: a person as avatar plus name and one detail line; the name is text, the initials are decorative. */
export function Persona({ size = "small", name = "Lim Wei Ling", detail = "Senior stylist", showDetail = true }: PersonaProps) {
  return (
    <div style={{ ...row, gap: size === "small" ? 8 : 12 }}>
      <span aria-hidden className={size === "large" ? "label-lg" : "label-sm"} style={{ width: size === "small" ? 24 : size === "large" ? 56 : 40, height: size === "small" ? 24 : size === "large" ? 56 : 40, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
      <div><span className={size === "large" ? "label-lg" : "label-md"}>{name}</span>{showDetail && <><br /><span className="body-xs" style={muted}>{detail}</span></>}</div>
    </div>
  );
}
