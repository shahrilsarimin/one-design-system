import * as React from "react";
import { FieldShell, fieldStyle } from "./_internal";

export type PhoneFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; countryCode?: string; countries?: { code: string; label: string }[]; onCountryChange?: (code: string) => void; error?: string; helper?: string };

/** One DS Phone field: country code picker plus a tel input (inputMode tel, autocomplete tel-national). Accepts pasted numbers with +60 or 0. */
export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(function PhoneField({ label, countryCode = "+60", countries = [{ code: "+60", label: "Malaysia +60" }], onCountryChange, error, helper, id, disabled, ...rest }, ref) {
  const auto = React.useId(); const iid = id ?? auto;
  return (
    <FieldShell id={iid} label={label} error={error} helper={helper} disabled={disabled}>
      <div style={{ display: "flex", gap: "var(--space-inline-sm)" }}>
        <select aria-label="Country code" value={countryCode} disabled={disabled} onChange={(e) => onCountryChange?.(e.target.value)} className="body-lg" style={{ ...fieldStyle(error), width: "auto" }}>
          {countries.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
        </select>
        <input ref={ref} id={iid} type="tel" inputMode="tel" autoComplete="tel-national" disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={error || helper ? `${iid}-note` : undefined} {...rest} className="body-lg" style={fieldStyle(error)} />
      </div>
    </FieldShell>
  );
});
PhoneField.displayName = "PhoneField";
