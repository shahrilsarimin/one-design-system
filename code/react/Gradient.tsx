export type GradientProps = { tone?: "dusk" | "ember" | "lilac" | "mist";
  /** Small accent field in the top corner (Figma Show accent). */ accent?: boolean; className?: string };

/**
 * One DS Gradient: a soft mesh of elongated, blurred brand fields with grain (never one round orb).
 * Place it as the back layer of a relative, overflow-hidden panel. Decorative: hidden from assistive tech.
 */
export function Gradient({ tone = "dusk", accent = true, className }: GradientProps) {
  return <div className={["one-gradient", className].filter(Boolean).join(" ")} data-tone={tone} data-accent={accent ? "true" : "false"} aria-hidden="true" />;
}
