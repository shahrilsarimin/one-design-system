import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type SyncBadgeProps = {
  /** Figma: State (variant) */
  state?: "fresh" | "syncing" | "stale" | "failed";
  ago?: string;
};

/** One DS Sync badge: says how current synced data is, in relative time, and announces changes politely. */
export function SyncBadge({ state = "fresh", ago = "2 min ago" }: SyncBadgeProps) {
  return (
    <span role="status" className="label-xs" style={{ ...pill(), height: 24, background: state === "failed" ? "var(--color-feedback-error-surface)" : "var(--color-surface-sunken)", color: state === "failed" ? "var(--color-feedback-error-text)" : undefined }}>
      <span aria-hidden>{state === "syncing" ? "↻" : state === "failed" ? "!" : "●"}</span>{state === "fresh" ? `Synced ${ago}` : state === "syncing" ? "Syncing…" : state === "stale" ? `Last synced ${ago}` : "Sync failed. Retry"}
    </span>
  );
}
