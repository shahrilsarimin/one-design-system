import * as React from "react";
import { FieldShell, fieldStyle } from "./_internal";

export type PasswordFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; helper?: string; error?: string; showStrength?: boolean; isNew?: boolean };

const strengthOf = (v: string) => { let s = 0; if (v.length >= 8) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v)) s++; return s; };
const WORDS = ["Too short", "Weak", "Fair", "Good", "Strong"];

/** One DS Password field: reveal toggle (aria-pressed, 44 px target), strength said in words in a polite live region, paste and password managers allowed. */
export const PasswordField = React.forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField({ label, helper, error, showStrength, isNew, id, disabled, value, defaultValue, onChange, ...rest }, ref) {
  const auto = React.useId(); const iid = id ?? auto;
  const [shown, setShown] = React.useState(false);
  const [text, setText] = React.useState(String(value ?? defaultValue ?? ""));
  const s = strengthOf(String(value ?? text));
  return (
    <FieldShell id={iid} label={label} helper={helper} error={error} disabled={disabled}>
      <div style={{ position: "relative" }}>
        <input ref={ref} id={iid} type={shown ? "text" : "password"} autoComplete={isNew ? "new-password" : "current-password"} disabled={disabled} value={value} defaultValue={value === undefined ? defaultValue : undefined}
          onChange={(e) => { setText(e.target.value); onChange?.(e); }} aria-invalid={error ? true : undefined} aria-describedby={error || helper ? `${iid}-note` : undefined}
          {...rest} className="body-lg" style={{ ...fieldStyle(error), paddingRight: "calc(var(--platform-touch-target) + 4px)" }} />
        <button type="button" aria-label="Show password" aria-pressed={shown} disabled={disabled} onClick={() => setShown((v) => !v)}
          style={{ position: "absolute", right: 0, top: 0, height: "100%", minWidth: "var(--platform-touch-target)", border: 0, background: "transparent", color: "var(--color-text-secondary)" }}>{shown ? "Hide" : "Show"}</button>
      </div>
      {showStrength && <div aria-live="polite" className="body-sm" style={{ display: "flex", alignItems: "center", gap: "var(--space-inline-sm)", color: "var(--color-text-secondary)" }}>
        <span aria-hidden style={{ display: "flex", gap: 4 }}>{[0, 1, 2, 3].map((i) => <span key={i} style={{ width: 32, height: 4, borderRadius: 2, background: i < s ? "var(--color-text-primary)" : "var(--color-border-default)" }} />)}</span>
        Strength: {WORDS[s]}
      </div>}
    </FieldShell>
  );
});
PasswordField.displayName = "PasswordField";
