export type GradientProps = {
  /**
   * Blossom (default) is pale pink: only ink text sits on it, so keep the panel on the light theme.
   * Deep tones (indigo, sunset, ocean, forest, berry) take white headline text, one per screen.
   */
  tone?: "blossom" | "indigo" | "sunset" | "ocean" | "forest" | "berry";
  className?: string;
};

/**
 * One DS Gradient: a base from Brand gradient/*, one light radial, two soft glows and grain (never one round orb).
 * Every tone has the same base in every theme. Place it as the back layer of a relative, overflow-hidden panel.
 * Decorative: hidden from assistive tech.
 */
export function Gradient({ tone = "blossom", className }: GradientProps) {
  return <div className={["one-gradient", className].filter(Boolean).join(" ")} data-tone={tone} aria-hidden="true" />;
}
