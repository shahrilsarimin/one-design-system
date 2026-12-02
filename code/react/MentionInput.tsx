import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type MentionInputProps = {
  /** Figma: State (variant) */
  state?: "default" | "suggesting";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Helper (text) */
  helper?: string;
  /** Figma: Text before (text) */
  textBefore?: string;
  /** Figma: Text after (text) */
  textAfter?: string;
};

/** One DS Mention input: writes a note and tags a teammate with @; suggestions show the role so the right person is picked. */
export function MentionInput({ state = "default", label = "Internal note", helper = "Only your team can see this", textBefore = "Can ", textAfter = "Lim check the colour?" }: MentionInputProps) {
  const id = React.useId();
  return (
    <div style={{ ...stack("var(--space-stack-sm)"), position: "relative" }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <textarea id={id} rows={3} defaultValue={`${textBefore}@${textAfter}`} aria-describedby={`${id}-h`} className="body-md" style={{ ...fieldStyle(), height: "auto", padding: 12 }} />
      <span aria-live="polite" className="one-sr-only">{state === "suggesting" ? "2 people match. Use arrow keys to choose." : ""}</span>
      {state === "suggesting" && <ul id={`${id}-l`} role="listbox" aria-label="People" style={{ ...card, listStyle: "none", margin: 0, padding: 4, boxShadow: "var(--elevation-2)" }}>
        {[["Lim Wei Ling", "Stylist"], ["Muthu Kumar", "Manager"]].map(([n, r]) => <li key={n} role="option" aria-selected={false} className="body-md" style={{ padding: "8px 12px" }}>{n} <span style={muted}>· {r}</span></li>)}</ul>}
      <span id={`${id}-h`} className="body-sm" style={muted}>{helper}</span>
    </div>
  );
}
