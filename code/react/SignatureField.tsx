import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type SignatureFieldProps = {
  /** Figma: State (variant) */
  state?: "empty" | "signed" | "error";
  /** Figma: Helper (text) */
  helper?: string;
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Clear label (text) */
  clearLabel?: string;
  /** Figma: Placeholder (text) */
  placeholder?: string;
};

/** One DS Signature field: captures a handwritten signature with a typed-name fallback for keyboard users; Clear is always there. Not the only consent mechanism. */
export function SignatureField({ state = "empty", helper = "Aisyah Rahman · 2 Dec 2026", label = "Signature", clearLabel = "Clear", placeholder = "Sign here" }: SignatureFieldProps) {
  const [typed, setTyped] = React.useState("");
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className="label-md" style={{ padding: 0 }}>{label}</legend>
      <div style={{ ...stone, height: 140, display: "grid", placeItems: "center", outline: state === "error" ? "1px solid var(--field-border-error)" : undefined }}>
        <canvas aria-label={`${label} pad. You can type your name instead.`} role="img" width={320} height={120} style={{ width: "100%", height: 120 }} />
        {!typed && state !== "signed" && <span aria-hidden className="body-sm" style={{ ...muted, position: "absolute" }}>{placeholder}</span>}
      </div>
      <div style={{ ...row, justifyContent: "space-between" }}>
        <label className="body-sm" style={row}>Type my name <input value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="name" className="body-md" style={{ ...fieldStyle(), height: 36, width: 200 }} /></label>
        <button type="button" onClick={() => setTyped("")} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>{clearLabel}</button>
      </div>
      <span role={state === "error" ? "alert" : undefined} className="body-sm" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "error" ? "Sign or type your name to continue" : helper}</span>
    </fieldset>
  );
}
