import * as React from "react";

export type FloatingActionButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { icon: React.ReactNode; label: string; extended?: boolean };

/** One DS Floating action button: the one constant action on a mobile screen, bottom right, 16 above the tab bar. Icon type is named by aria-label; Extended shows the label. Use a header Primary button on desktop. */
export const FloatingActionButton = React.forwardRef<HTMLButtonElement, FloatingActionButtonProps>(function FloatingActionButton({ icon, label, extended, style, ...rest }, ref) {
  return (
    <button ref={ref} type="button" aria-label={extended ? undefined : label} {...rest} className="label-lg one-press"
      style={{ position: "fixed", right: 16, bottom: "calc(var(--platform-tab-bar-height) + 16px)", height: 56, minWidth: 56, padding: extended ? "0 20px" : 0, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        border: 0, borderRadius: "var(--radius-pill)", background: "var(--button-primary-bg)", color: "var(--button-primary-label)", boxShadow: "var(--elevation-3)", zIndex: "var(--z-sticky)" as unknown as number, ...style }}>
      <span aria-hidden style={{ display: "flex" }}>{icon}</span>{extended && label}
    </button>
  );
});
FloatingActionButton.displayName = "FloatingActionButton";
