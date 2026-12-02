import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type TimePickerProps = {
  /** Figma: Type (variant) */
  type?: "slots" | "field";
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  /** Figma: Group label (text) */
  groupLabel?: string;
  /** Figma: Slots (slot) */
  slots?: React.ReactNode;
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Value (text) */
  value?: string;
};

/** One DS Time picker: picks a time slot (radiogroup; unavailable slots stay visible, struck and named unavailable) or a time in a field. */
export function TimePicker({ type = "slots", state = "default", groupLabel = "Morning", slots, label = "Time", value = "10:30" }: TimePickerProps) {
  const id = React.useId(); const times = [{ t: "9:00", free: true }, { t: "9:30", free: false }, { t: "10:00", free: true }, { t: "10:30", free: true }]; const [picked, setPicked] = React.useState("10:00");
  return (
    type === "field" ? <div style={stack("var(--space-stack-sm)")}><label htmlFor={id} className="label-md">{label}</label><input id={id} type="time" defaultValue={value} disabled={state === "disabled"} className="body-lg" style={fieldStyle()} /></div>
    : <div role="radiogroup" aria-labelledby={`${id}-g`} style={stack("var(--space-stack-sm)")}>
      <span id={`${id}-g`} className="label-md">{groupLabel}</span>
      {slots ?? <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>{times.map((t) => <button key={t.t} type="button" role="radio" aria-checked={picked === t.t} aria-disabled={!t.free || state === "disabled"} onClick={() => t.free && state !== "disabled" && setPicked(t.t)}
        className="label-md" style={{ ...pill(picked === t.t), justifyContent: "center", textDecoration: t.free ? undefined : "line-through", opacity: t.free ? undefined : "var(--opacity-disabled)" }}>{t.t}{!t.free && <span className="one-sr-only">, unavailable</span>}</button>)}</div>}
    </div>
  );
}
