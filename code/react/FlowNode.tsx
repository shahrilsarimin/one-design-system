import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type FlowNodeProps = {
  /** Figma: Type (variant) */
  type?: "trigger" | "condition" | "action" | "approval";
  /** Figma: State (variant) */
  state?: "default" | "error";
  /** Figma: Show menu (boolean) */
  showMenu?: boolean;
  /** Figma: Menu icon (swap) */
  menuIcon?: React.ReactNode;
  /** Figma: Error (text) */
  error?: string;
  title?: string;
};

/** One DS Flow node: one step in an automation (trigger, condition, action, approval); errors are written on the node. */
export function FlowNode({ type = "trigger", state = "default", showMenu = true, menuIcon, error = "Choose a message template", title = "Send reminder 24h before" }: FlowNodeProps) {
  return (
    <div role="group" aria-label={`${type} step: ${title}`} style={{ ...card, width: 240, ...stack("6px"), boxShadow: state === "error" ? "inset 0 0 0 2px var(--color-feedback-error-border)" : card.boxShadow }}>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-xs" style={muted}>{type.charAt(0).toUpperCase() + type.slice(1)}</span>{showMenu && <button type="button" aria-label={`Options for ${title}`} aria-haspopup="menu" style={{ ...btnReset, width: 32, height: 32 }}><span aria-hidden>{menuIcon ?? "⋯"}</span></button>}</div>
      <span className="label-md">{title}</span>
      {state === "error" && <span role="alert" className="body-xs" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>}
    </div>
  );
}
