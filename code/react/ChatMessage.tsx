import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type ChatMessageProps = {
  /** Figma: Sender (variant) */
  sender?: "customer" | "ai-agent" | "business" | "typing";
  /** Figma: Message (text) */
  message?: string;
  /** Figma: Show meta (boolean) */
  showMeta?: boolean;
  /** Figma: Time (text) */
  time?: string;
};

/** One DS Chat message: one message in a conversation; the customer is on the right, the AI agent is labelled as AI, every message keeps its time. */
export function ChatMessage({ sender = "customer", message = "Can I move my booking to Tuesday?", showMeta = true, time = "10:40" }: ChatMessageProps) {
  const who = sender === "ai-agent" ? "AI receptionist" : sender === "business" ? "Seri Studio" : "Customer";
  return (
    <div style={{ display: "flex", justifyContent: sender === "customer" ? "flex-end" : "flex-start" }}>
      <article aria-label={`${who} at ${time}`} style={{ maxWidth: "75%", padding: "10px 14px", borderRadius: 16, background: sender === "customer" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: sender === "customer" ? "var(--color-text-inverse)" : undefined }}>
        {sender === "typing" ? <span role="status" aria-label={`${who} is typing`} className="body-md">…</span> : <p className="body-md" style={{ margin: 0 }}>{message}</p>}
        {showMeta && sender !== "typing" && <span className="body-xs" style={{ opacity: 0.7 }}>{who} · {time}</span>}
      </article>
    </div>
  );
}
