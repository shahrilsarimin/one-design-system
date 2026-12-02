import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type LogoCloudProps = {
  /** Figma: Type (variant) */
  type?: "static" | "marquee";
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Logo cloud: shows who uses it; names are text (or images with the company name as alt), one row; the marquee pauses for reduced motion. */
export function LogoCloud({ type = "static", title = "Trusted by 1,200 studios" }: LogoCloudProps) {
  const logos = ["Huda Hair", "Studio Lima", "Kedai Gunting", "Bloom Spa", "Kopi Barber"];
  return (
    <section aria-label={title} style={stack("var(--space-stack-sm)")}>
      <span className="label-sm" style={{ ...muted, textAlign: "center" }}>{title}</span>
      <ul className={type === "marquee" ? "one-marquee" : undefined} style={{ ...row, justifyContent: "center", flexWrap: "wrap", gap: "var(--space-inline-xl)", listStyle: "none", margin: 0, padding: 0 }}>{logos.map((l) => <li key={l} className="label-lg" style={{ color: "var(--color-text-tertiary)" }}>{l}</li>)}</ul>
    </section>
  );
}
