import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type LoaderProps = {
  /** Figma: Type (variant) */
  type?: "dots" | "bar" | "pull-to-refresh" | "page" | "inline";
  /** Figma: Label (text) */
  label?: string;
};

/** One DS Loader: a labelled loading indicator for dots, bar, pull to refresh, page or inline use; the label says what is loading. */
export function Loader({ type = "dots", label = "Loading bookings…" }: LoaderProps) {
  return (
    <div role="status" aria-live="polite" style={{ display: "grid", justifyItems: "center", gap: 8, padding: type === "page" ? "var(--space-layout-md)" : 8 }}>
      {type === "dots" && <span aria-hidden style={{ ...row, gap: 4 }}>{[0, 1, 2].map((i) => <span key={i} className="one-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-text-primary)", animationDelay: `${i * 150}ms` }} />)}</span>}
      {type === "bar" && <span aria-hidden style={{ width: 160, height: 4, borderRadius: 2, background: "var(--color-surface-sunken)", overflow: "hidden" }}><span className="one-pulse" style={{ display: "block", width: "40%", height: "100%", background: "var(--color-text-primary)" }} /></span>}
      {(type === "page" || type === "inline" || type === "pull-to-refresh") && <span aria-hidden className="one-spinner" style={{ width: type === "page" ? 32 : 16, height: type === "page" ? 32 : 16 }} />}
      <span className={type === "inline" ? "body-sm" : "body-md"} style={muted}>{label}</span>
    </div>
  );
}
