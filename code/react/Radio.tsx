import * as React from "react";

export type RadioOption = { value: string; label: string; description?: string; disabled?: boolean };
export type RadioGroupProps = { label: string; name?: string; options: RadioOption[]; value?: string; onChange?: (value: string) => void; disabled?: boolean };

/** One DS Radio group: native radios in a fieldset with a legend, so arrow keys move the selection and the group is announced. Use for 2 to 6 visible options. */
export function RadioGroup({ label, name, options, value, onChange, disabled }: RadioGroupProps) {
  const auto = React.useId();
  const group = name ?? auto;
  return (
    <fieldset disabled={disabled} style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <legend className="label-md" style={{ marginBottom: "var(--space-stack-sm)", color: "var(--color-text-primary)" }}>{label}</legend>
      {options.map((o) => {
        const id = `${group}-${o.value}`;
        return (
          <label key={o.value} htmlFor={id} style={{ display: "flex", gap: "var(--space-inline-md)", alignItems: "flex-start", minHeight: "var(--platform-touch-target)" }}>
            <input id={id} type="radio" name={group} value={o.value} checked={value === undefined ? undefined : value === o.value} disabled={o.disabled}
              onChange={() => onChange?.(o.value)} aria-describedby={o.description ? `${id}-d` : undefined}
              style={{ width: 20, height: 20, margin: 2, accentColor: "var(--color-action-primary-bg)" }} />
            <span style={{ display: "grid", gap: "var(--space-stack-xs)" }}>
              <span className="body-md">{o.label}</span>
              {o.description && <span id={`${id}-d`} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{o.description}</span>}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
