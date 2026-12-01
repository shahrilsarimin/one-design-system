import * as React from "react";

export type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "checked"> & {
  label: string;
  description?: string;
  checked?: boolean | "mixed";
};

/** One DS Checkbox: a native checkbox (keyboard and screen reader for free) with label and optional description sharing one hit target. "mixed" sets the indeterminate state. */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, description, checked, id, disabled, style, ...rest }, ref) {
  const auto = React.useId();
  const inputId = id ?? auto;
  const inner = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  React.useEffect(() => { if (inner.current) inner.current.indeterminate = checked === "mixed"; }, [checked]);
  return (
    <label htmlFor={inputId} style={{ display: "flex", gap: "var(--space-inline-md)", alignItems: "flex-start", minHeight: "var(--platform-touch-target)", opacity: disabled ? "var(--opacity-disabled)" : undefined, ...style }}>
      <input ref={inner} id={inputId} type="checkbox" disabled={disabled} checked={checked === "mixed" ? false : checked} aria-checked={checked === "mixed" ? "mixed" : undefined}
        aria-describedby={description ? `${inputId}-d` : undefined} {...rest}
        style={{ width: 20, height: 20, margin: 2, accentColor: "var(--color-action-primary-bg)" }} />
      <span style={{ display: "grid", gap: "var(--space-stack-xs)" }}>
        <span className="body-md" style={{ color: "var(--color-text-primary)" }}>{label}</span>
        {description && <span id={`${inputId}-d`} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{description}</span>}
      </span>
    </label>
  );
});
Checkbox.displayName = "Checkbox";
