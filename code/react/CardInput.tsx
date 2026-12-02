import * as React from "react";
import { fieldStyle } from "./_internal";

export type CardValue = { number: string; expiry: string; cvc: string };
export type CardInputProps = { label?: string; value: CardValue; onChange: (v: CardValue) => void; error?: string; helper?: string; disabled?: boolean };

const group4 = (v: string) => v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
const expiry = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };

/** One DS Card input: number, expiry and CVC as one group, with cc-number, cc-exp and cc-csc autofill, a 4-4-4-4 mask and values kept after an error. No network logos. */
export function CardInput({ label = "Card details", value, onChange, error, helper = "Your card details are encrypted.", disabled }: CardInputProps) {
  const id = React.useId();
  const note = `${id}-note`;
  const common = { disabled, "aria-invalid": error ? true : undefined, "aria-describedby": note, className: "body-lg" } as const;
  return (
    <fieldset disabled={disabled} style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <legend className="label-md" style={{ padding: 0, marginBottom: "var(--space-stack-sm)" }}>{label}</legend>
      <input {...common} aria-label="Card number" inputMode="numeric" autoComplete="cc-number" value={value.number} onChange={(e) => onChange({ ...value, number: group4(e.target.value) })} style={fieldStyle(error)} />
      <div style={{ display: "flex", gap: "var(--space-inline-sm)" }}>
        <input {...common} aria-label="Expiry date, MM/YY" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={value.expiry} onChange={(e) => onChange({ ...value, expiry: expiry(e.target.value) })} style={fieldStyle(error)} />
        <input {...common} aria-label="Security code" inputMode="numeric" autoComplete="cc-csc" maxLength={4} value={value.cvc} onChange={(e) => onChange({ ...value, cvc: e.target.value.replace(/\D/g, "") })} style={fieldStyle(error)} />
      </div>
      <span id={note} role={error ? "alert" : undefined} className="body-sm" style={{ color: error ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{error ?? helper}</span>
    </fieldset>
  );
}
