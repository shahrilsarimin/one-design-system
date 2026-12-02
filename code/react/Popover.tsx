import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type PopoverProps = {
  /** Figma: Type (variant) */
  type?: "confirm" | "info";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Actions (slot) */
  actions?: React.ReactNode;
  trigger?: string;
};

/** One DS Popover: rich content next to its trigger (non-modal dialog); Escape or an outside click closes it. Use Dialog or Drawer for long forms. */
export function Popover({ type = "confirm", title = "Move to Thursday?", body = "Aisyah gets a message with the new time.", actions, trigger = "Reschedule" }: PopoverProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);
  return (
    <div style={{ position: "relative", width: "fit-content" }} ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-md" style={pill()}>{trigger}</button>
      {open && <div id={id} role="dialog" aria-labelledby={`${id}-t`} style={{ position: "absolute", top: "100%", left: 0, marginTop: 8, width: 280, ...card, boxShadow: "var(--elevation-3)", ...stack("var(--space-stack-sm)"), zIndex: "var(--z-dropdown)" as unknown as number }}>
        <h3 id={`${id}-t`} className="label-lg" style={{ margin: 0 }}>{title}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{body}</p>
        {type === "confirm" && (actions ?? <div style={{ ...row, justifyContent: "flex-end" }}><button type="button" onClick={() => setOpen(false)} className="label-md" style={pill()}>Cancel</button><button type="button" onClick={() => setOpen(false)} className="label-md" style={pill(true)}>Confirm</button></div>)}
      </div>}
    </div>
  );
}
