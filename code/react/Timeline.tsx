import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type TimelineProps = {
  /** Figma: Type (variant) */
  type?: "activity" | "compact";
  /** Figma: Events (slot) */
  events?: React.ReactNode;
};

/** One DS Timeline: events in order (an ordered list), newest first, each with its time. */
export function Timeline({ type = "activity", events }: TimelineProps) {
  const items = [["10:42", "AI receptionist booked Aisyah for Tue 10:30"], ["10:40", "Aisyah asked about Tuesday"], ["09:15", "Reminder sent to 12 customers"]];
  return (
    <ol style={{ listStyle: "none", margin: 0, padding: 0, ...stack(type === "compact" ? "var(--space-stack-xs)" : "var(--space-stack-md)") }}>
      {events ?? items.map((e) => <li key={e[0]} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 12 }}><span aria-hidden style={{ width: 8, height: 8, marginTop: 6, borderRadius: "50%", background: "var(--color-text-primary)" }} />
        <div><span className="body-md">{e[1]}</span>{type !== "compact" && <><br /><time className="body-xs" style={muted}>{e[0]}</time></>}</div></li>)}
    </ol>
  );
}
