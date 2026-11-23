import * as React from "react";

type Base = Omit<React.InputHTMLAttributes<HTMLInputElement>, "children"> & { helper?: string; error?: string; iconStart?: React.ReactNode };
/** A visible label is the default; a field without one must still have an accessible name. */
export type TextFieldProps = Base & ({ label: string } | { label?: undefined; "aria-label": string });

/** One DS Text field: --field-height, --field-radius, 1px --field-border (3:1), label above, helper or error below.
 * The value uses body/lg (16 px) so iOS Safari does not zoom on focus. Hover and focus come from .one-field (see the One CSS). */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, helper, error, iconStart, id, className, style, ...rest }, ref) {
  const autoId = React.useId();
  const fid = id ?? autoId;
  const edge = error ? ({ "--one-field-border": "var(--field-border-error)" } as React.CSSProperties) : undefined;
  return (
    <div style={{ display: "grid", gap: "var(--space-stack-sm)" }}>
      {label && <label htmlFor={fid} className="label-sm" style={{ color: rest.disabled ? "var(--color-text-disabled)" : "var(--color-text-primary)" }}>{label}</label>}
      <div className="one-field" style={{ ...edge, display: "flex", alignItems: "center", gap: "var(--space-inline-sm)", height: "var(--field-height)", padding: "0 var(--field-padding)",
        borderRadius: "var(--field-radius)", background: "var(--one-field-bg, var(--field-bg))", border: "var(--border-width-default) solid var(--one-field-border, var(--field-border))" }}>
        {iconStart}
        <input ref={ref} id={fid} aria-invalid={!!error || undefined} aria-describedby={helper || error ? fid + "-hint" : undefined} {...rest}
          className={["body-lg", className].filter(Boolean).join(" ")} style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: "transparent", color: "var(--one-field-fg, var(--color-text-primary))", ...style }} />
      </div>
      {(helper || error) && <p id={fid + "-hint"} role={error ? "alert" : undefined} className="body-sm" style={{ color: error ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{error ?? helper}</p>}
    </div>
  );
});
TextField.displayName = "TextField";
