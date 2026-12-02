import * as React from "react";
import { KeypadKey } from "./KeypadKey";

export type KeypadProps = { type?: "numeric" | "decimal"; onKey: (digit: string) => void; onDelete: () => void; label?: string };

/** One DS Keypad: in-app numeric keypad for PINs, amounts and codes, used where the system keyboard can't be (PIN entry, amount hero). On the web prefer inputMode="numeric". Keep the field being filled in view above it. */
export function Keypad({ type = "numeric", onKey, onDelete, label = "Keypad" }: KeypadProps) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <div role="group" aria-label={label} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-stack-xs)", maxWidth: 420, marginInline: "auto" }}>
      {keys.map((k) => <KeypadKey key={k} value={k} onClick={() => onKey(k)} />)}
      {type === "decimal" ? <KeypadKey value="." label="Decimal point" onClick={() => onKey(".")} /> : <span />}
      <KeypadKey value="0" onClick={() => onKey("0")} />
      <KeypadKey value="⌫" label="Delete" onClick={onDelete} />
    </div>
  );
}
