import * as React from "react";

export type SelectProps = Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "children"> & { label: string; options: { value: string; label: string }[]; error?: string; helper?: string };

/** One DS Select: a native select styled as a One field. Label above, error below it (role="alert"). Use Combobox when the list needs search. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, options, error, helper, id, disabled, style, ...rest }, ref) {
  const auto = React.useId();
  const sid = id ?? auto;
  const note = error ? `${sid}-e` : helper ? `${sid}-h` : undefined;
  return (
    <div style={{ display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={sid} className="label-md">{label}</label>
      <select ref={ref} id={sid} disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={note} {...rest}
        className="body-lg" style={{ height: "var(--field-height)", padding: "0 var(--field-padding)", borderRadius: "var(--field-radius)", background: "var(--field-bg)", color: "var(--field-text)",
          border: `1px solid ${error ? "var(--field-border-error)" : "var(--field-border)"}`, ...style }}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error ? <span id={note} role="alert" className="body-sm" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>
        : helper ? <span id={note} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{helper}</span> : null}
    </div>
  );
});
Select.displayName = "Select";
