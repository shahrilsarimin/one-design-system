import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type ContextualHelpProps = {
  /** Figma: State (variant) */
  state?: "closed" | "open";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Show link (boolean) */
  showLink?: boolean;
  /** Figma: Link label (text) */
  linkLabel?: string;
};

/** One DS Contextual help: explains one term or setting on demand next to it; opens on click, not hover, so touch and keyboard work. */
export function ContextualHelp({ state = "closed", label = "What is a deposit?", title = "Deposits", body = "A small amount customers pay when booking. It is refunded if they cancel 24 hours before.", showLink = true, linkLabel = "Deposit settings" }: ContextualHelpProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(state === "open"); const ref = React.useRef<HTMLSpanElement>(null); useDismiss(open, () => setOpen(false), ref);
  return (
    <span style={{ position: "relative", display: "inline-flex" }} ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-sm" style={{ ...btnReset, ...row, gap: 4, minHeight: 32 }}><span aria-hidden>?</span>{label}</button>
      {open && <div id={id} role="dialog" aria-labelledby={`${id}-t`} style={{ position: "absolute", top: "100%", left: 0, marginTop: 6, width: 280, ...card, boxShadow: "var(--elevation-3)", ...stack("6px"), zIndex: "var(--z-dropdown)" as unknown as number }}>
        <h3 id={`${id}-t`} className="label-md" style={{ margin: 0 }}>{title}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{body}</p>
        {showLink && <a href="#" className="label-sm">{linkLabel}</a>}</div>}
    </span>
  );
}
