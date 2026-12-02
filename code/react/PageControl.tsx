import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type PageControlProps = {
  /** Figma: Count (variant) */
  count?: "3" | "4" | "5";
  /** Figma: Style (variant) */
  style?: "on-light" | "on-dark";
  /** Figma: Counter (text) */
  counter?: string;
  /** Figma: Show counter (boolean) */
  showCounter?: boolean;
};

/** One DS Page control: shows how many pages a carousel or onboarding has and which is current; past 7, use a counter instead. */
export function PageControl({ count = "3", style = "on-light", counter, showCounter = true }: PageControlProps) {
  const [cur, setCur] = React.useState(0);
  return (
    <div style={row}>
      <div role="tablist" aria-label="Pages" style={{ ...row, gap: 6 }}>{Array.from({ length: Number(count) }, (_, i) => <button key={i} type="button" role="tab" aria-selected={i === cur} aria-label={`Page ${i + 1} of ${count}`} onClick={() => setCur(i)} style={{ ...btnReset, width: 24, height: 24, display: "grid", placeItems: "center" }}><span aria-hidden style={{ width: i === cur ? 16 : 6, height: 6, borderRadius: 3, background: style === "on-dark" ? "var(--color-text-inverse)" : "var(--color-text-primary)", opacity: i === cur ? 1 : 0.3 }} /></button>)}</div>
      {showCounter && <span className="label-sm" style={muted}>{counter ?? `${cur + 1} of ${count}`}</span>}
    </div>
  );
}
