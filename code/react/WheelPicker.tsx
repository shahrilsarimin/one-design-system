import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type WheelPickerProps = {
  /** Figma: Type (variant) */
  type?: "12-hour" | "24-hour" | "date";
  /** Figma: Show title (boolean) */
  showTitle?: boolean;
};

/** One DS Wheel picker: picks a time or date on a phone with scrolling columns (each a labelled list); matches the device's 12 or 24-hour setting. Use Date picker or Time picker on desktop. */
export function WheelPicker({ type = "12-hour", showTitle = true }: WheelPickerProps) {
  const n = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i).padStart(2, "0"));
  const cols = type === "date" ? [{ name: "Day", opts: n(1, 31) }, { name: "Month", opts: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] }, { name: "Year", opts: n(1940, 2010).reverse() }]
    : type === "24-hour" ? [{ name: "Hour", opts: n(0, 23) }, { name: "Minute", opts: n(0, 59) }] : [{ name: "Hour", opts: n(1, 12) }, { name: "Minute", opts: n(0, 59) }, { name: "AM or PM", opts: ["AM", "PM"] }];
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className={showTitle ? "label-md" : "one-sr-only"} style={{ padding: 0 }}>{type === "date" ? "Date of birth" : "Time"}</legend>
      <div style={{ ...row, justifyContent: "center", ...stone }}>
        {cols.map((c) => <select key={c.name} aria-label={c.name} size={3} defaultValue={c.opts[1]} className="numeric-md" style={{ border: 0, background: "transparent", textAlign: "center", overflowY: "auto" }}>{c.opts.map((o) => <option key={o}>{o}</option>)}</select>)}
      </div>
    </fieldset>
  );
}
