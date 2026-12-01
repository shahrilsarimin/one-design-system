import * as React from "react";

export type IconButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Accessible name. Icon-only buttons must say what they do ("Close", "More actions"). */
  label: string;
  icon: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "stone";
  size?: "lg" | "md" | "sm";
};

const SIZE = { lg: 48, md: 40, sm: 32 };
const FILL = { primary: "var(--color-action-primary-bg)", secondary: "var(--color-surface-raised)", ghost: "transparent", stone: "var(--color-surface-sunken)" };

/** One DS Icon button: round, icon only, always named. md and sm extend their hit area to the platform touch target (.one-hit). */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ label, icon, variant = "ghost", size = "md", disabled, className, style, ...rest }, ref) {
  return (
    <button ref={ref} type="button" aria-label={label} title={label} disabled={disabled} {...rest}
      className={["one-press", size !== "lg" ? "one-hit" : "", className].filter(Boolean).join(" ")}
      style={{ position: "relative", width: SIZE[size], height: SIZE[size], borderRadius: "var(--radius-pill)", border: 0, display: "inline-grid", placeItems: "center",
        background: disabled ? "var(--color-action-disabled-bg)" : FILL[variant], color: variant === "primary" ? "var(--color-text-on-action)" : "var(--color-text-primary)",
        boxShadow: variant === "secondary" ? "var(--elevation-1)" : "none", opacity: disabled ? "var(--opacity-disabled)" : undefined, ...style }}>
      <span aria-hidden style={{ display: "inline-flex" }}>{icon}</span>
    </button>
  );
});
IconButton.displayName = "IconButton";
