import * as React from "react";

export type SwitchProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & { label: string; checked: boolean; onChange?: (checked: boolean) => void };

/** One DS Switch: a button with role="switch" that applies its change at once. The Off knob has a 3:1 edge (field/border-hover, DEC-20 audit fix). */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch({ label, checked, onChange, disabled, style, ...rest }, ref) {
  return (
    <button ref={ref} type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange?.(!checked)} {...rest}
      className="one-hit" style={{ position: "relative", width: 44, height: 24, borderRadius: "var(--radius-pill)", border: checked ? 0 : "1px solid var(--color-border-strong)",
        background: checked ? "var(--color-action-primary-bg)" : "var(--color-surface-sunken)", padding: 0, opacity: disabled ? "var(--opacity-disabled)" : undefined,
        transition: "background var(--motion-feedback-duration) var(--motion-feedback-easing)", ...style }}>
      <span aria-hidden style={{ position: "absolute", top: checked ? 2 : 1, left: checked ? 22 : 1, width: 20, height: 20, borderRadius: "50%", background: "var(--color-surface-base)",
        boxShadow: checked ? "var(--elevation-1)" : "inset 0 0 0 1px var(--field-border-hover)", transition: "left var(--motion-feedback-duration) var(--motion-feedback-easing)" }} />
    </button>
  );
});
Switch.displayName = "Switch";
