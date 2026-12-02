import * as React from "react";
import { FieldShell } from "./_internal";

export type AmountInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode"> & { label: string; currency?: string; balance?: string; error?: string; helper?: string };

/** One DS Amount input: the hero money field. Opens the decimal keypad, shows the currency before the number and the balance or limit under it. */
export const AmountInput = React.forwardRef<HTMLInputElement, AmountInputProps>(function AmountInput({ label, currency = "RM", balance, error, helper, id, disabled, style, ...rest }, ref) {
  const auto = React.useId(); const iid = id ?? auto;
  return (
    <FieldShell id={iid} label={label} error={error} helper={error ? undefined : balance ?? helper} disabled={disabled}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-inline-sm)", padding: "var(--space-inset-md)", borderRadius: "var(--radius-lg)", background: "var(--color-surface-sunken)", outline: error ? "1px solid var(--field-border-error)" : undefined }}>
        <span className="heading-sm" aria-hidden style={{ color: "var(--color-text-secondary)" }}>{currency}</span>
        <input ref={ref} id={iid} inputMode="decimal" autoComplete="off" disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={error || balance || helper ? `${iid}-note` : undefined}
          aria-label={`${label} in ${currency}`} {...rest} className="numeric-xl" style={{ border: 0, background: "transparent", width: "100%", fontVariantNumeric: "tabular-nums", color: "var(--color-text-primary)", ...style }} />
      </div>
    </FieldShell>
  );
});
AmountInput.displayName = "AmountInput";
