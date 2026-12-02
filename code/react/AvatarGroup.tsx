import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type AvatarGroupProps = {
  /** Figma: Size (variant) */
  size?: "medium" | "small";
  /** Figma: More label (text) */
  moreLabel?: string;
  /** Figma: Avatars (slot) */
  avatars?: React.ReactNode;
};

/** One DS Avatar group: several people at a glance, named once as a group. Use a list when names matter more than presence. */
export function AvatarGroup({ size = "medium", moreLabel = "+3", avatars }: AvatarGroupProps) {
  const people = ["Lim Wei Ling", "Muthu Kumar", "Sarah Tan"];
  return (
    <div role="img" aria-label={`${people.join(", ")} and ${moreLabel?.replace("+", "")} more`} style={{ display: "flex" }}>
      {avatars ?? people.map((p, i) => <span key={p} aria-hidden className={size === "small" ? "label-xs" : "label-sm"} style={{ width: size === "small" ? 24 : 32, height: size === "small" ? 24 : 32, marginLeft: i ? -8 : 0, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", boxShadow: "0 0 0 2px var(--color-surface-base)" }}>{p.split(" ").map((w) => w[0]).join("")}</span>)}
      <span aria-hidden className="label-xs" style={{ marginLeft: -8, width: size === "small" ? 24 : 32, height: size === "small" ? 24 : 32, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}>{moreLabel}</span>
    </div>
  );
}
