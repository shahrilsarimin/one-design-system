import * as React from "react";

export type ScrimProps = { tone?: "dark" | "light"; spinner?: boolean; onClick?: () => void; busyLabel?: string };

/** One DS Scrim: dims the page behind an overlay; hidden from assistive tech (the overlay above carries the name). With spinner it is a blocking loading state announced politely. */
export function Scrim({ tone = "dark", spinner, onClick, busyLabel = "Loading" }: ScrimProps) {
  return (
    <div aria-hidden={spinner ? undefined : true} role={spinner ? "status" : undefined} aria-label={spinner ? busyLabel : undefined} onClick={onClick}
      style={{ position: "fixed", inset: 0, zIndex: "var(--z-overlay)" as unknown as number, display: "grid", placeItems: "center", background: tone === "dark" ? "rgb(0 0 0 / var(--opacity-scrim))" : "rgb(255 255 255 / 0.72)" }}>
      {spinner && <span className="one-spinner" aria-hidden />}
    </div>
  );
}
