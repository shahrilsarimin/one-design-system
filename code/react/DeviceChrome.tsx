import type * as React from "react";

type Tone = "default" | "dark";
const toneAttr = (tone: Tone) => (tone === "dark" ? { "data-theme": "dark" } : {});

export type StatusBarProps = { platform?: "ios" | "ipados" | "android"; tone?: Tone; time?: string; showBackground?: boolean };

/** One DS Status bar for device mockups and prototypes. In a shipped app the OS draws this; never render it in production UI. */
export function StatusBar({ platform = "ios", tone = "default", time = "10:58", showBackground = true }: StatusBarProps) {
  const height = { ios: 62, ipados: 24, android: 48 }[platform];
  const font = platform === "android" ? "500 14px/20px Roboto, system-ui, sans-serif" : platform === "ipados" ? "600 13px/16px 'SF Pro', system-ui, sans-serif" : "600 17px/22px 'SF Pro', system-ui, sans-serif";
  return (
    <div {...toneAttr(tone)} aria-hidden="true" data-one-chrome="status-bar"
      style={{ boxSizing: "border-box", height, display: "flex", alignItems: "center", justifyContent: "space-between", padding: platform === "ios" ? "10px 32px 0 40px" : "0 20px", color: "var(--color-text-primary)", background: showBackground ? "var(--color-surface-base)" : "transparent", font }}>
      <span>{time}</span>
      <span style={{ display: "inline-flex", gap: 6 }}>▂▄▆█ ◠ ▭</span>
    </div>
  );
}

export type HomeIndicatorProps = { device?: "iphone" | "ipad"; tone?: Tone; showBackground?: boolean };

/** One DS Home indicator: bottom gesture affordance for iPhone and iPad mockups. */
export function HomeIndicator({ device = "iphone", tone = "default", showBackground = true }: HomeIndicatorProps) {
  return (
    <div {...toneAttr(tone)} aria-hidden="true" data-one-chrome="home-indicator"
      style={{ boxSizing: "border-box", height: device === "ipad" ? 20 : 34, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: device === "ipad" ? 6 : 8, background: showBackground ? "var(--color-surface-base)" : "transparent" }}>
      <span style={{ width: device === "ipad" ? 320 : 144, height: 5, borderRadius: 100, background: "var(--color-text-primary)" }} />
    </div>
  );
}

export type BrowserBarProps = { browser?: "chrome" | "safari-macos" | "safari-ios"; url?: string; tabTitle?: string; tone?: Tone; glass?: boolean; /** Chrome only: window controls, macOS traffic lights (left) or Windows caption buttons (right). */ os?: "macos" | "windows" };

/** One DS browser chrome for web mockups: Chrome tab strip + toolbar, Safari macOS toolbar, or the iOS 26 Safari bar (solid by default; glass on request). Device chrome reproduces fixed OS measurements, so its sizes are literal. */
export function BrowserBar({ browser = "chrome", url = "one.example", tabTitle = "One", tone = "default", glass = false, os = "macos" }: BrowserBarProps) {
  const pill: React.CSSProperties = { boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, borderRadius: "var(--radius-pill)", background: "var(--color-surface-sunken)", color: "var(--color-text-primary)", font: "400 14px/20px var(--font-body)" };
  if (browser === "safari-ios") {
    const surface: React.CSSProperties = glass
      ? { background: "color-mix(in srgb, var(--color-surface-raised) 60%, transparent)", backdropFilter: "blur(24px)" }
      : { background: "var(--color-surface-raised)", boxShadow: "inset 0 0 0 1px var(--color-border-subtle)" };
    return (
      <div {...toneAttr(tone)} aria-hidden="true" data-one-chrome="safari-ios" style={{ boxSizing: "border-box", display: "flex", gap: 8, padding: "8px 16px" }}>
        <span style={{ ...pill, ...surface, width: 48, height: 48 }}>‹</span>
        <span style={{ ...pill, ...surface, flex: 1, height: 48 }}>{url}</span>
        <span style={{ ...pill, ...surface, width: 48, height: 48 }}>⋯</span>
      </div>
    );
  }
  const lights = (
    <span style={{ display: "inline-flex", gap: 8 }}>
      {["var(--chrome-traffic-close)", "var(--chrome-traffic-minimize)", "var(--chrome-traffic-zoom)"].map((c) => <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}
    </span>
  );
  if (browser === "safari-macos") {
    return (
      <div {...toneAttr(tone)} aria-hidden="true" data-one-chrome="safari-macos" style={{ boxSizing: "border-box", height: 52, display: "flex", alignItems: "center", gap: 16, padding: "0 20px", background: "var(--color-surface-base)", borderBottom: "1px solid var(--color-border-subtle)" }}>
        {lights}
        <span style={{ flex: 1, display: "flex", justifyContent: "center" }}><span style={{ ...pill, borderRadius: "var(--radius-md)", width: 480, height: 32, font: "400 13px/16px 'SF Pro', system-ui" }}>{url}</span></span>
      </div>
    );
  }
  return (
    <div {...toneAttr(tone)} aria-hidden="true" data-one-chrome="chrome" style={{ background: "var(--color-surface-sunken)" }}>
      <div style={{ boxSizing: "border-box", height: 40, display: "flex", alignItems: "flex-end", gap: 8, padding: "8px 20px 0" }}>
        {os === "macos" && <span style={{ paddingBottom: 10 }}>{lights}</span>}
        <span style={{ width: 240, height: 32, display: "flex", alignItems: "center", padding: "0 12px", borderRadius: "10px 10px 0 0", background: "var(--color-surface-base)", color: "var(--color-text-primary)", font: "400 12px/16px var(--font-body)" }}>{tabTitle}</span>
        {os === "windows" && (
          <span data-one-chrome-controls="windows" style={{ marginLeft: "auto", alignSelf: "stretch", display: "inline-flex", alignItems: "center", gap: 24, paddingBottom: 8, color: "var(--color-text-secondary)", font: "400 12px/16px var(--font-body)" }}>
            <span>─</span><span>☐</span><span>✕</span>
          </span>
        )}
      </div>
      <div style={{ boxSizing: "border-box", height: 44, display: "flex", alignItems: "center", gap: 16, padding: "0 12px", background: "var(--color-surface-base)", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <span style={{ ...pill, flex: 1, height: 34, justifyContent: "flex-start", padding: "0 14px" }}>{url}</span>
      </div>
    </div>
  );
}
