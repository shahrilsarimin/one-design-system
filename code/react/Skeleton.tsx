import * as React from "react";

export type SkeletonProps = { type?: "text" | "row" | "card" | "list"; lines?: number; label?: string };

/** One DS Skeleton: placeholder shapes in the real layout. One polite status says what is loading; the shapes are hidden from screen readers. Shimmer stops under reduced motion (.one-skeleton). */
export function Skeleton({ type = "row", lines = 3, label = "Loading" }: SkeletonProps) {
  const bar = (w: string, h = 12) => <span className="one-skeleton" style={{ display: "block", width: w, height: h, borderRadius: "var(--radius-sm)", background: "var(--color-surface-sunken)" }} />;
  const rows = type === "list" ? lines : 1;
  return (
    <div role="status" aria-busy="true" style={{ display: "grid", gap: "var(--space-stack-md)" }}>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{label}</span>
      <div aria-hidden style={{ display: "grid", gap: "var(--space-stack-md)" }}>
        {type === "card" ? <>{bar("100%", 160)}{bar("60%", 16)}{bar("40%")}</>
          : type === "text" ? Array.from({ length: lines }, (_, i) => <React.Fragment key={i}>{bar(i === lines - 1 ? "60%" : "100%")}</React.Fragment>)
          : Array.from({ length: rows }, (_, i) => (
            <div key={i} style={{ display: "flex", gap: "var(--space-inline-md)", alignItems: "center" }}>
              <span className="one-skeleton" style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--color-surface-sunken)", flex: "none" }} />
              <div style={{ display: "grid", gap: "var(--space-stack-xs)", flex: 1 }}>{bar("70%")}{bar("40%")}</div>
            </div>
          ))}
      </div>
    </div>
  );
}
