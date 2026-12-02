import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type SaveBarProps = {
  /** Figma: State (variant) */
  state?: "unsaved" | "saving" | "error";
  /** Figma: Message (text) */
  message?: string;
};

/** One DS Save bar: appears when a page has unsaved edits, with Save and Discard; errors keep the edits and offer retry. */
export function SaveBar({ state = "unsaved", message = "You have unsaved changes to opening hours." }: SaveBarProps) {
  return (
    <div role={state === "error" ? "alert" : "region"} aria-label="Unsaved changes" style={{ ...row, flexWrap: "wrap", padding: "12px var(--layout-margin)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", borderRadius: 16, boxShadow: "var(--elevation-3)" }}>
      <span className="body-sm" style={{ flex: 1, minWidth: 180 }}>{state === "error" ? "Couldn't save. Check your connection and try again." : message}</span>
      <button type="button" disabled={state === "saving"} className="label-md" style={{ ...btnReset, color: "inherit", minHeight: 44, padding: "0 12px" }}>Discard</button>
      <button type="button" aria-disabled={state === "saving"} className="label-md" style={{ ...pill(), background: "var(--color-surface-base)", color: "var(--color-text-primary)" }}>{state === "saving" ? "Saving…" : state === "error" ? "Try again" : "Save changes"}</button>
    </div>
  );
}
