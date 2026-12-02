import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type ConditionBuilderProps = {
  /** Figma: Type (variant) */
  type?: "single" | "group";
  /** Figma: Show add (boolean) */
  showAdd?: boolean;
  /** Figma: Add icon (swap) */
  addIcon?: React.ReactNode;
  /** Figma: Field prefix (text) */
  fieldPrefix?: string;
  /** Figma: Amount (text) */
  amount?: string;
  /** Figma: Operator (text) */
  operator?: string;
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Add rule label (text) */
  addRuleLabel?: string;
  /** Figma: And label (text) */
  andLabel?: string;
  /** Figma: Or label (text) */
  orLabel?: string;
};

/** One DS Condition builder: builds rules from field, operator and value rows in plain words; one group level at most. */
export function ConditionBuilder({ type = "single", showAdd = true, addIcon, fieldPrefix = "Booking total", amount = "RM 100", operator = "is more than", value = "RM 100", addRuleLabel = "Add rule", andLabel = "and", orLabel = "or" }: ConditionBuilderProps) {
  const [rules, setRules] = React.useState<string[]>([value ?? amount ?? ""]);
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className="label-md" style={{ padding: 0 }}>Rules</legend>
      {rules.map((r, i) => <div key={i} role="group" aria-label={`Rule ${i + 1}`} style={{ ...row, flexWrap: "wrap" }}>
        {i > 0 && <span className="label-sm" style={muted}>{type === "group" ? orLabel : andLabel}</span>}
        <span className="body-md">{fieldPrefix}</span>
        <select aria-label="Operator" defaultValue={operator} className="body-md" style={{ ...fieldStyle(), width: "auto", height: 36 }}><option>{operator}</option><option>is less than</option><option>is</option></select>
        <input aria-label="Value" defaultValue={r} className="body-md" style={{ ...fieldStyle(), width: 120, height: 36 }} />
      </div>)}
      {showAdd && <button type="button" onClick={() => setRules([...rules, value])} className="label-md" style={{ ...pill(), justifySelf: "start" }}>{addIcon && <span aria-hidden style={{ display: "flex" }}>{addIcon}</span>}{addRuleLabel}</button>}
      <span aria-live="polite" className="body-sm" style={muted}>{rules.length} rule{rules.length === 1 ? "" : "s"}</span>
    </fieldset>
  );
}
