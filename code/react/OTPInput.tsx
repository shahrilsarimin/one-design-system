import * as React from "react";

export type OTPInputProps = { label: string; length?: number; value: string; onChange: (v: string) => void; error?: string; helper?: string; disabled?: boolean; autoFocus?: boolean };

/** One DS OTP input: one-time code (TAC). Autofills from SMS (autocomplete one-time-code), accepts paste, moves focus digit to digit, Backspace goes back. No separate submit: act when complete. */
export function OTPInput({ label, length = 6, value, onChange, error, helper, disabled, autoFocus }: OTPInputProps) {
  const id = React.useId();
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");
  const set = (i: number, d: string) => { const clean = d.replace(/\D/g, ""); if (!clean) return;
    const next = (value.slice(0, i) + clean + value.slice(i + clean.length)).slice(0, length); onChange(next); refs.current[Math.min(i + clean.length, length - 1)]?.focus(); };
  return (
    <fieldset aria-describedby={error || helper ? `${id}-note` : undefined} disabled={disabled} style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <legend className="label-md" style={{ padding: 0, marginBottom: "var(--space-stack-sm)" }}>{label}</legend>
      <div style={{ display: "flex", gap: "var(--space-inline-sm)" }}>
        {digits.map((d, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el; }} value={d} inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} maxLength={length} autoFocus={autoFocus && i === 0}
            aria-label={`Digit ${i + 1} of ${length}`} aria-invalid={error ? true : undefined}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === "Backspace" && !d && i > 0) { onChange(value.slice(0, i - 1) + value.slice(i)); refs.current[i - 1]?.focus(); } }}
            className="numeric-lg" style={{ width: 48, height: 56, textAlign: "center", borderRadius: "var(--field-radius)", background: "var(--field-bg)", border: `1px solid ${error ? "var(--field-border-error)" : "var(--field-border)"}` }} />
        ))}
      </div>
      {error ? <span id={`${id}-note`} role="alert" className="body-sm" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>
        : helper ? <span id={`${id}-note`} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{helper}</span> : null}
    </fieldset>
  );
}
