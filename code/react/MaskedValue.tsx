import * as React from "react";

export type MaskedValueProps = { label: string; value: string; last?: number; copy?: boolean; size?: "medium" | "large"; remaskAfterMs?: number };

/** One DS Masked value: shows only the last digits; Reveal is a toggle button that re-masks after 30 s and announces the change; Copy says "Copied" politely. Never revealed by default. */
export function MaskedValue({ label, value, last = 4, copy = true, size = "medium", remaskAfterMs = 30000 }: MaskedValueProps) {
  const [shown, setShown] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => { if (!shown) return; const t = setTimeout(() => setShown(false), remaskAfterMs); return () => clearTimeout(t); }, [shown, remaskAfterMs]);
  const masked = "•••• " + value.slice(-last);
  return (
    <div style={{ display: "grid", gap: "var(--space-stack-xs)" }}>
      <span className="label-sm" style={{ color: "var(--color-text-secondary)" }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-inline-sm)" }}>
        <span className={size === "large" ? "numeric-lg" : "numeric-md"} style={{ fontVariantNumeric: "tabular-nums" }}>{shown ? value : masked}</span>
        <button type="button" aria-pressed={shown} onClick={() => setShown((v) => !v)} className="label-md" style={{ minHeight: "var(--platform-touch-target)", border: 0, background: "transparent", textDecoration: "underline" }}>{shown ? "Hide" : "Reveal"}</button>
        {copy && <button type="button" onClick={async () => { try { await navigator.clipboard?.writeText(value); } catch { /* clipboard blocked */ } setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          className="label-md" style={{ minHeight: "var(--platform-touch-target)", border: 0, background: "transparent", textDecoration: "underline" }}>Copy</button>}
      </div>
      <span aria-live="polite" className="one-sr-only">{shown ? `${label} revealed` : ""}{copied ? "Copied" : ""}</span>
    </div>
  );
}
