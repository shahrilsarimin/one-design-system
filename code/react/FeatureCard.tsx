import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type FeatureCardProps = {
  /** Figma: Media (variant) */
  media?: "gradient" | "none";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
};

/** One DS Feature card: explains one capability in a grid; the same background on every card, body up to 3 lines. */
export function FeatureCard({ media = "gradient", title = "Books while you sleep", body = "Your AI receptionist answers chats and fills empty slots.", icon }: FeatureCardProps) {
  return (
    <article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      {media === "gradient" && <div aria-hidden style={{ position: "relative", overflow: "hidden", height: 120, borderRadius: "var(--radius-md)" }}><span aria-hidden className="one-gradient" /></div>}
      {icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <h3 className="label-lg" style={{ margin: 0 }}>{title}</h3><p className="body-md" style={{ margin: 0, ...muted }}>{body}</p>
    </article>
  );
}
