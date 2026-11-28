export type GradientProps = {
  /** Soft tones for light surfaces; Deep tones (indigo, sunset, ocean, forest, berry) for dark bands with white headline text, one per screen. */
  tone?: "dusk" | "ember" | "lilac" | "mist" | "indigo" | "sunset" | "ocean" | "forest" | "berry";
  /** Small accent field in the top corner (Figma Show accent). */ accent?: boolean; className?: string };

/**
 * One DS Gradient: a mesh of elongated, blurred brand fields with grain (never one round orb).
 * Soft tones sit on the theme surface; Deep tones sit on a gradient/deep-* base that is the same in every theme.
 * Place it as the back layer of a relative, overflow-hidden panel. Decorative: hidden from assistive tech.
 */
export function Gradient({ tone = "dusk", accent = true, className }: GradientProps) {
  return <div className={["one-gradient", className].filter(Boolean).join(" ")} data-tone={tone} data-accent={accent ? "true" : "false"} aria-hidden="true" />;
}
