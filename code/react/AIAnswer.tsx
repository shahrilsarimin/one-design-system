import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type AIAnswerProps = {
  /** Figma: State (variant) */
  state?: "complete" | "collapsed" | "generating";
  /** Figma: Content (slot) */
  content?: React.ReactNode;
  /** Figma: Sources (slot) */
  sources?: React.ReactNode;
  /** Figma: Answer (text) */
  answer?: string;
  /** Figma: Meta (text) */
  meta?: string;
  /** Figma: Show meta (boolean) */
  showMeta?: boolean;
  /** Figma: Show sources (boolean) */
  showSources?: boolean;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Show follow-ups (boolean) */
  showFollowUps?: boolean;
  /** Figma: Status (text) */
  status?: string;
};

/** One DS AI answer: an AI answer labelled as AI, with sources, a status while generating (aria-busy), and follow-ups. */
export function AIAnswer({ state = "complete", content, sources, answer = "Tuesday has two free slots: 9:00 and 11:00.", meta = "Based on today's calendar", showMeta = true, showSources = true, showActions = true, showFollowUps = true, status = "Checking the calendar…" }: AIAnswerProps) {
  return (
    <article aria-busy={state === "generating"} style={stack("var(--space-stack-sm)")}>
      <span className="label-xs" style={{ ...pill(), height: 22, width: "fit-content" }}><span aria-hidden>✦</span>AI receptionist</span>
      {state === "generating" ? <p role="status" className="body-md" style={{ margin: 0, ...muted }}>{status}</p> : content ?? <p className="body-md" style={{ margin: 0, ...(state === "collapsed" ? { display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" } : {}) }}>{answer}</p>}
      {state === "collapsed" && <button type="button" className="label-sm" style={{ ...btnReset, width: "fit-content", minHeight: 32 }}>Show full answer</button>}
      {showMeta && state !== "generating" && <span className="body-xs" style={muted}>{meta}</span>}
      {showSources && state !== "generating" && sources}
      {showActions && state !== "generating" && <div role="toolbar" aria-label="Answer actions" style={row}><button type="button" aria-label="Copy" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>⧉</span></button></div>}
      {showFollowUps && state === "complete" && <button type="button" className="label-md" style={{ ...pill(), width: "fit-content" }}>Book the 11:00 slot</button>}
    </article>
  );
}
