import * as React from "react";

export type ButtonGroupProps = { children: React.ReactNode; layout?: "inline" | "stacked"; label?: string };

/** One DS Button group: up to 3 related actions as one group, 8 apart. Inline puts Primary last; Stacked (mobile) puts Primary first at full width. */
export function ButtonGroup({ children, layout = "inline", label }: ButtonGroupProps) {
  return (
    <div role="group" aria-label={label} style={{ display: "flex", flexDirection: layout === "stacked" ? "column-reverse" : "row", gap: layout === "stacked" ? "var(--space-stack-sm)" : "var(--space-inline-sm)", alignItems: layout === "stacked" ? "stretch" : "center", justifyContent: "flex-end", flexWrap: "wrap" }}>
      {children}
    </div>
  );
}
