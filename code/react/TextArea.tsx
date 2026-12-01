import * as React from "react";

export type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string; helper?: string };

/** One DS Text area: label above, helper or error below, a live character count when maxLength is set (announced politely). */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea({ label, error, helper, id, maxLength, value, defaultValue, onChange, disabled, style, ...rest }, ref) {
  const auto = React.useId();
  const tid = id ?? auto;
  const [count, setCount] = React.useState(String(value ?? defaultValue ?? "").length);
  const note = error ? `${tid}-e` : helper ? `${tid}-h` : undefined;
  return (
    <div style={{ display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={tid} className="label-md">{label}</label>
      <textarea ref={ref} id={tid} maxLength={maxLength} value={value} defaultValue={defaultValue} disabled={disabled} aria-invalid={error ? true : undefined}
        aria-describedby={[note, maxLength ? `${tid}-c` : ""].filter(Boolean).join(" ") || undefined}
        onChange={(e) => { setCount(e.target.value.length); onChange?.(e); }} {...rest}
        className="body-lg" style={{ minHeight: 96, padding: "var(--field-padding)", borderRadius: "var(--field-radius)", background: "var(--field-bg)", color: "var(--field-text)",
          border: `1px solid ${error ? "var(--field-border-error)" : "var(--field-border)"}`, resize: "vertical", ...style }} />
      <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-inline-md)" }}>
        {error ? <span id={note} role="alert" className="body-sm" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>
          : helper ? <span id={note} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{helper}</span> : <span />}
        {maxLength ? <span id={`${tid}-c`} aria-live="polite" className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{count} of {maxLength}</span> : null}
      </div>
    </div>
  );
});
TextArea.displayName = "TextArea";
