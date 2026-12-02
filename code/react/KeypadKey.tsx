import * as React from "react";

export type KeypadKeyProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { value: string; label?: string; sub?: string };

/** One DS Keypad key: one 56 px key of the in-app keypad. Pass label for keys without text (for example "Delete"). */
export const KeypadKey = React.forwardRef<HTMLButtonElement, KeypadKeyProps>(function KeypadKey({ value, label, sub, style, ...rest }, ref) {
  return (
    <button ref={ref} type="button" aria-label={label} {...rest} className="label-lg one-press"
      style={{ height: 56, border: 0, borderRadius: "var(--radius-md)", background: "transparent", color: "var(--color-text-primary)", display: "grid", placeItems: "center", ...style }}>
      <span aria-hidden={label ? true : undefined}>{value}</span>{sub && <span aria-hidden className="caption" style={{ color: "var(--color-text-secondary)" }}>{sub}</span>}
    </button>
  );
});
KeypadKey.displayName = "KeypadKey";
