import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type CookieConsentProps = {
  /** Figma: Type (variant) */
  type?: "card" | "bar";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Secondary action (text) */
  secondaryAction?: string;
  /** Figma: Settings link (text) */
  settingsLink?: string;
};

/** One DS Cookie consent: asks before non-essential cookies; Reject is as easy to find as Accept, and settings are one link away. */
export function CookieConsent({ type = "card", title = "Cookies on Seri Studio", showActions = true, secondaryAction = "Reject non-essential", settingsLink = "Cookie settings" }: CookieConsentProps) {
  const id = React.useId();
  return (
    <section role="region" aria-labelledby={id} style={{ ...card, boxShadow: "var(--elevation-3)", ...(type === "bar" ? { ...row, flexWrap: "wrap", borderRadius: 0 } : { ...stack("var(--space-stack-sm)"), maxWidth: 380 }) }}>
      <div style={{ flex: 1, minWidth: 240 }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{title}</h2><p className="body-sm" style={{ margin: "4px 0 0", ...muted }}>We use cookies to keep you signed in. Analytics only with your OK. <a href="#" style={{ color: "inherit" }}>{settingsLink}</a></p></div>
      {showActions && <div style={{ ...row, flexWrap: "wrap" }}><button type="button" className="label-md" style={pill()}>{secondaryAction}</button><button type="button" className="label-md" style={pill()}>Accept all</button></div>}
    </section>
  );
}
