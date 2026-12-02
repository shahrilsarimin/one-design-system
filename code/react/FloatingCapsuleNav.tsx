import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type FloatingCapsuleNavProps = {
  /** Figma: Tone (variant) */
  tone?: "light" | "dark";
  /** Figma: Link label (text) */
  linkLabel?: string;
};

/** One DS Floating capsule nav: compact sticky nav after scroll; never alongside a full Top navigation. */
export function FloatingCapsuleNav({ tone = "light", linkLabel = "Start free" }: FloatingCapsuleNavProps) {
  return (
    <nav aria-label="Main" style={{ position: "sticky", top: 16, margin: "0 auto", width: "fit-content", ...row, padding: 6, borderRadius: "var(--radius-pill)", background: tone === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-base)", color: tone === "dark" ? "var(--color-text-inverse)" : undefined, boxShadow: "var(--elevation-2)" }}>
      {["Product", "Pricing", "Customers"].map((l, i) => <a key={l} href="#" aria-current={i === 0 ? "page" : undefined} className="label-md" style={{ color: "inherit", textDecoration: "none", padding: "8px 14px" }}>{l}</a>)}
      <a href="#" className="label-md" style={{ ...pill(tone !== "dark"), textDecoration: "none" }}>{linkLabel}</a>
    </nav>
  );
}
