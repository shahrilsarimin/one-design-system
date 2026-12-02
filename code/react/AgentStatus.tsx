import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type AgentStatusProps = {
  /** Figma: State (variant) */
  state?: "online" | "busy" | "needs-you" | "paused";
  /** Figma: Status (text) */
  status?: string;
  /** Figma: Show meta (boolean) */
  showMeta?: boolean;
};

/** One DS Agent status: what the AI agent is doing right now, in words; Needs you is the only state that asks for attention. */
export function AgentStatus({ state = "online", status = "Online", showMeta = true }: AgentStatusProps) {
  return (
    <div role="status" style={{ ...row, ...card, padding: "10px 14px", width: "fit-content" }}>
      <span aria-hidden style={{ width: 10, height: 10, borderRadius: "50%", background: state === "online" ? "var(--color-feedback-success-icon)" : state === "needs-you" ? "var(--color-feedback-warning-icon)" : state === "busy" ? "var(--color-feedback-info-icon)" : "var(--color-border-default)" }} />
      <span><span className="label-md">AI receptionist · {status}</span>{showMeta && <><br /><span className="body-xs" style={muted}>{state === "needs-you" ? "2 chats waiting for your reply" : state === "paused" ? "Paused by you at 18:00" : "Answered 14 chats today"}</span></>}</span>
    </div>
  );
}
