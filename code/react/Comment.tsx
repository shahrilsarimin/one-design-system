import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type CommentProps = {
  /** Figma: Type (variant) */
  type?: "comment" | "reply" | "internal-note";
  /** Figma: Author (text) */
  author?: string;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Reply (text) */
  reply?: string;
  /** Figma: Resolve (text) */
  resolve?: string;
  body?: string;
};

/** One DS Comment: one remark in a thread; internal notes say in words that only the team sees them. */
export function Comment({ type = "comment", author = "Lim Wei Ling", showActions = true, reply = "Reply", resolve = "Resolve", body = "Can we move the colour slot to 11:00?" }: CommentProps) {
  return (
    <article aria-label={`${type === "internal-note" ? "Internal note" : "Comment"} by ${author}`} style={{ ...stack("var(--space-stack-xs)"), marginLeft: type === "reply" ? 40 : 0, ...(type === "internal-note" ? { ...stone, padding: "var(--space-inset-sm)" } : {}) }}>
      <div style={{ ...row, gap: 8 }}><span className="label-md">{author}</span><time className="body-xs" style={muted}>2h</time>{type === "internal-note" && <span className="label-xs" style={{ ...pill(), height: 20 }}>Only your team sees this</span>}</div>
      <p className="body-md" style={{ margin: 0 }}>{body}</p>
      {showActions && <div style={{ ...row, gap: 4 }}><button type="button" className="label-sm" style={{ ...btnReset, minHeight: 32, padding: "0 8px" }}>{reply}</button><button type="button" className="label-sm" style={{ ...btnReset, minHeight: 32, padding: "0 8px" }}>{resolve}</button></div>}
    </article>
  );
}
