import * as React from "react";

export type QuickActionProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { icon: React.ReactNode; label: string; tone?: "stone" | "primary" };

/** One DS Quick action: a shortcut tile under a hero figure, 4 in a row, label up to 10 characters. */
export const QuickAction = React.forwardRef<HTMLButtonElement, QuickActionProps>(function QuickAction({ icon, label, tone = "stone", disabled, style, ...rest }, ref) {
  return (
    <button ref={ref} type="button" disabled={disabled} {...rest} className="label-sm one-press"
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-stack-sm)", border: 0, background: "transparent", color: "var(--color-text-primary)", minWidth: 64, opacity: disabled ? "var(--opacity-disabled)" : undefined, ...style }}>
      <span aria-hidden style={{ width: 48, height: 48, borderRadius: "50%", display: "grid", placeItems: "center", background: tone === "primary" ? "var(--button-primary-bg)" : "var(--color-surface-sunken)", color: tone === "primary" ? "var(--button-primary-label)" : "inherit" }}>{icon}</span>
      {label}
    </button>
  );
});
QuickAction.displayName = "QuickAction";
