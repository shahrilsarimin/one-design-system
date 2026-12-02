import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type PromptComposerProps = {
  /** Figma: State (variant) */
  state?: "empty" | "focus" | "generating" | "disabled";
  /** Figma: Prompt (text) */
  prompt?: string;
  /** Figma: Model icon (swap) */
  modelIcon?: React.ReactNode;
  /** Figma: Model label (text) */
  modelLabel?: string;
  /** Figma: Prompt sample (text) */
  promptSample?: string;
  onSubmit?: (text: string) => void;
  onStop?: () => void;
};

/** One DS Prompt composer: AI input. Enter sends, Shift+Enter adds a line, Stop replaces Send while generating; the model stays visible. */
export function PromptComposer({ state = "empty", prompt = "", modelIcon, modelLabel = "Assistant", promptSample = "Ask about today's bookings", onSubmit, onStop }: PromptComposerProps) {
  const id = React.useId(); const [text, setText] = React.useState(prompt);
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (state !== "generating") onSubmit?.(text); }} style={{ ...card, ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="one-sr-only">Message</label>
      <textarea id={id} rows={2} value={text} disabled={state === "disabled"} placeholder={promptSample} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} className="body-lg" style={{ border: 0, resize: "none", background: "transparent" }} />
      <div style={{ ...row, justifyContent: "space-between" }}>
        <span className="label-sm" style={{ ...row, gap: 6, ...muted }}>{modelIcon && <span aria-hidden style={{ display: "flex" }}>{modelIcon}</span>}{modelLabel}</span>
        {state === "generating" ? <button type="button" onClick={onStop} className="label-md" style={pill(true)}>Stop</button> : <button type="submit" disabled={state === "disabled" || !text.trim()} className="label-md" style={pill(true)}>Send</button>}
      </div>
    </form>
  );
}
