import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type TransferListProps = {
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  /** Figma: Show counts (boolean) */
  showCounts?: boolean;
};

/** One DS Transfer list: moves items between two named lists with checkboxes and Move buttons (never drag only); counts stay live. */
export function TransferList({ state = "default", showCounts = true }: TransferListProps) {
  const [left, setLeft] = React.useState(["Haircut", "Beard trim"]); const [right, setRight] = React.useState(["Colour"]); const [pick, setPick] = React.useState<string[]>([]);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "var(--space-inline-md)", alignItems: "center", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {[["Not offered online", left, setLeft], ["Offered online", right, setRight]].map(([title, items], side) => <fieldset key={String(title)} disabled={state === "disabled"} style={{ ...card, margin: 0 }}>
        <legend className="label-md">{String(title)}{showCounts && ` (${(items as string[]).length})`}</legend>
        {(items as string[]).map((it) => <label key={it} className="body-md" style={{ ...row, minHeight: 36 }}><input type="checkbox" checked={pick.includes(it)} onChange={() => setPick(pick.includes(it) ? pick.filter((x) => x !== it) : [...pick, it])} />{it}</label>)}
      </fieldset>)}
      <div style={{ ...stack("var(--space-stack-sm)"), gridColumn: 2, gridRow: 1 }}>
        <button type="button" disabled={state === "disabled"} onClick={() => { setRight([...right, ...left.filter((x) => pick.includes(x))]); setLeft(left.filter((x) => !pick.includes(x))); setPick([]); }} className="label-md" style={pill()}>Move right</button>
        <button type="button" disabled={state === "disabled"} onClick={() => { setLeft([...left, ...right.filter((x) => pick.includes(x))]); setRight(right.filter((x) => !pick.includes(x))); setPick([]); }} className="label-md" style={pill()}>Move left</button>
      </div>
    </div>
  );
}
