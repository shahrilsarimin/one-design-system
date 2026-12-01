import * as React from "react";

export type TopAppBarProps = { title: string; subtitle?: string; onBack?: () => void; backLabel?: string; backIcon?: React.ReactNode; trailing?: React.ReactNode; large?: boolean };

/** One DS Top app bar: a header landmark with the screen title as the page's h1. Back is a 44 px button named "Back". */
export function TopAppBar({ title, subtitle, onBack, backLabel = "Back", backIcon, trailing, large }: TopAppBarProps) {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: "var(--z-sticky)" as unknown as number, display: "grid", gridTemplateColumns: "44px 1fr 44px", alignItems: "center", minHeight: large ? 96 : 44,
      padding: "0 var(--space-inset-xs)", background: "var(--nav-bg)" }}>
      {onBack ? <button type="button" aria-label={backLabel} onClick={onBack} style={{ width: 44, height: 44, border: 0, background: "transparent", display: "grid", placeItems: "center" }}><span aria-hidden>{backIcon ?? "‹"}</span></button> : <span />}
      <div style={{ textAlign: large ? "start" : "center", display: "grid" }}>
        <h1 className={large ? "heading-lg" : "label-md"} style={{ margin: 0 }}>{title}</h1>
        {subtitle && <span className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{subtitle}</span>}
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>{trailing}</div>
    </header>
  );
}
