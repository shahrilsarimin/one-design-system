import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "lg" | "md" | "sm" | "xs";
  loading?: boolean;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
};

const HEIGHT = { lg: "var(--button-height-lg)", md: "var(--button-height-md)", sm: "var(--button-height-sm)", xs: "var(--button-height-xs)" };
const COLORS = {
  primary: { bg: "var(--button-primary-bg)", hover: "var(--color-action-primary-bg-hover)", pressed: "var(--button-primary-bg-pressed)", fg: "var(--button-primary-label)" },
  secondary: { bg: "var(--button-secondary-bg)", hover: "var(--color-action-secondary-bg-hover)", pressed: "var(--color-action-secondary-bg-pressed)", fg: "var(--button-secondary-label)" },
  ghost: { bg: "transparent", hover: "var(--button-ghost-bg-hover)", pressed: "var(--color-surface-selected)", fg: "var(--color-text-primary)" },
  danger: { bg: "var(--color-action-danger-bg)", hover: "var(--color-action-danger-bg-hover)", pressed: "var(--color-action-danger-bg-pressed)", fg: "var(--color-text-on-action)" },
};

/**
 * One DS Button: pill, black primary in the default theme (recoloured by data-brand), white secondary with the elevation/1 ring.
 * Hover and pressed fills come from the .one-button class (state tokens); focus is the global 2 px outline.
 * md, sm and xs are shorter than the iOS and Android touch targets (44 / 48), so .one-hit extends the hit area to --platform-touch-target.
 * Loading shows the .one-spinner ring (the Figma Loading state) while the label keeps its place and stays in the accessible name.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = "primary", size = "md", loading, iconStart, iconEnd, children, disabled, onClick, className, style, ...rest }, ref) {
  const c = COLORS[variant];
  const small = size !== "lg";
  const vars = disabled
    ? { "--one-bg": "var(--button-disabled-bg)", "--one-fg": "var(--button-disabled-label)" }
    : { "--one-bg": c.bg, "--one-bg-hover": c.hover, "--one-bg-pressed": c.pressed, "--one-fg": c.fg };
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      className={["label-md", "one-press", "one-button", small ? "one-hit" : "", className].filter(Boolean).join(" ")}
      style={{
        ...(vars as React.CSSProperties),
        position: "relative", height: HEIGHT[size], padding: "0 var(--button-padding-x)", gap: "var(--button-gap)", border: 0,
        borderRadius: "var(--button-radius)", boxShadow: variant === "secondary" && !disabled ? "var(--elevation-1)" : "none",
        display: "inline-flex", alignItems: "center", cursor: loading ? "progress" : undefined, ...style,
      }}
    >
      {/* While loading the label is transparent but stays in place and in the accessible name, so the width does not jump. */}
      <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--button-gap)", opacity: loading ? 0 : undefined }}>
        {iconStart}
        {children}
        {iconEnd}
      </span>
      {loading && <span className="one-spinner" aria-hidden style={{ position: "absolute", inset: 0, margin: "auto" }} />}
    </button>
  );
});
Button.displayName = "Button";
