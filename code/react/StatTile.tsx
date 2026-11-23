import type * as React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

export type StatTileProps = { label: string; value: string; delta: string; trend?: "up" | "down" | "neutral";
  /** Leading icon beside the label (Figma Icon swap), e.g. a Lucide icon with aria-hidden. */ icon?: React.ReactNode };

/** One DS Stat tile: label, Geist Medium value (.numeric-lg), delta pill coloured by trend and labelled in words. */
export function StatTile({ label, value, delta, trend = "neutral", icon }: StatTileProps) {
  const tone = trend === "up" ? "success" : trend === "down" ? "error" : "neutral";
  const Icon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : null;
  return (
    <div style={{ background: "var(--color-surface-raised)", boxShadow: "var(--elevation-1)", borderRadius: "var(--card-radius)", padding: "var(--card-padding)", display: "grid", gap: "var(--space-stack-sm)" }}>
      <span className="label-md" style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-inline-icon)", color: "var(--color-text-secondary)" }}>{icon}{label}</span>
      <span className="numeric-lg" style={{ color: "var(--color-text-primary)" }}>{value}</span>
      <span className="label-sm" style={{ display: "inline-flex", gap: "var(--space-inline-xs)", alignItems: "center", width: "fit-content", padding: "var(--space-inset-2xs) var(--space-inline-icon)", borderRadius: "var(--badge-radius)",
        background: tone === "neutral" ? "var(--color-surface-sunken)" : `var(--color-feedback-${tone}-surface)`, color: tone === "neutral" ? "var(--color-text-secondary)" : `var(--color-feedback-${tone}-text)` }}>
        {Icon && <Icon aria-hidden style={{ width: "var(--size-icon-sm)", height: "var(--size-icon-sm)", strokeWidth: "var(--border-width-icon)" }} />}
        {trend !== "neutral" && <span className="one-sr-only">{trend === "up" ? "Up " : "Down "}</span>}{delta}
      </span>
    </div>
  );
}
