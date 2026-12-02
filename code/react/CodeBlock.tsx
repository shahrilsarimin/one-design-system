import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type CodeBlockProps = {
  /** Figma: Theme (variant) */
  theme?: "stone" | "dark";
  /** Figma: Code (text) */
  code?: string;
  /** Figma: Language (text) */
  language?: string;
  /** Figma: Copy icon (swap) */
  copyIcon?: React.ReactNode;
  /** Figma: Copy label (text) */
  copyLabel?: string;
};

/** One DS Code block: shows code as real text (scrollable, focusable), with its language and a Copy button that confirms politely. */
export function CodeBlock({ theme = "stone", code = "curl https://api.seri.studio/v1/bookings", language = "Shell", copyIcon, copyLabel = "Copy" }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  return (
    <figure style={{ margin: 0, borderRadius: "var(--radius-lg)", background: theme === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: theme === "dark" ? "var(--color-text-inverse)" : undefined }}>
      <figcaption style={{ ...row, justifyContent: "space-between", padding: "8px 12px" }} className="label-sm"><span>{language}</span><button type="button" onClick={async () => { try { await navigator.clipboard?.writeText(code ?? ""); } catch { /* blocked */ } setCopied(true); }} className="label-sm" style={{ ...btnReset, ...row, gap: 4, minHeight: 32 }}>{copyIcon && <span aria-hidden style={{ display: "flex" }}>{copyIcon}</span>}{copyLabel}</button></figcaption>
      <pre tabIndex={0} style={{ margin: 0, padding: "0 12px 12px", overflowX: "auto" }}><code className="body-sm">{code}</code></pre>
      <span aria-live="polite" className="one-sr-only">{copied ? "Copied" : ""}</span>
    </figure>
  );
}
