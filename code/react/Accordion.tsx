import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type AccordionProps = {
  /** Figma: State (variant) */
  state?: "closed" | "open" | "disabled";
  /** Figma: Question (text) */
  question?: string;
  /** Figma: Answer (text) */
  answer?: string;
};

/** One DS Accordion: shows and hides one section (button with aria-expanded inside a heading, panel as a region). Never hide critical information. */
export function Accordion({ state = "closed", question = "Can customers cancel online?", answer = "Yes, up to 24 hours before. Deposits are refunded automatically." }: AccordionProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(state === "open");
  return (
    <div style={{ borderBottom: "1px solid var(--color-border-subtle)" }}>
      <h3 style={{ margin: 0 }}><button type="button" id={`${id}-b`} aria-expanded={open} aria-controls={`${id}-p`} disabled={state === "disabled"} onClick={() => setOpen(!open)} className="label-lg" style={{ ...btnReset, width: "100%", display: "flex", justifyContent: "space-between", padding: "16px 0", textAlign: "left", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>{question}<span aria-hidden>{open ? "−" : "+"}</span></button></h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-b`} hidden={!open} className="body-md" style={{ paddingBottom: 16, ...muted }}>{answer}</div>
    </div>
  );
}
