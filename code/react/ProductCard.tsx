import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type ProductCardProps = {
  /** Figma: State (variant) */
  state?: "default" | "added";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Price (text) */
  price?: string;
  /** Figma: Show badge (boolean) */
  showBadge?: boolean;
  /** Figma: Show was price (boolean) */
  showWasPrice?: boolean;
  /** Figma: Star icon (swap) */
  starIcon?: React.ReactNode;
  /** Figma: Was (text) */
  was?: string;
  /** Figma: Rating label (text) */
  ratingLabel?: string;
};

/** One DS Product card: sells one item: photo, title, rating, price with an accessible was-price, and one action that confirms Added. */
export function ProductCard({ state = "default", title = "Hair repair mask", price = "RM 59", showBadge = true, showWasPrice = true, starIcon, was = "RM 79", ratingLabel = "4.8 (210 reviews)" }: ProductCardProps) {
  const [added, setAdded] = React.useState(state === "added");
  return (
    <article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <div aria-hidden className="one-media-placeholder" data-label="Product photo" style={{ aspectRatio: "4 / 3", borderRadius: "var(--radius-md)", position: "relative" }}>{showBadge && <span className="label-xs" style={{ position: "absolute", top: 8, left: 8, ...pill(true), height: 24 }}>New</span>}</div>
      <h3 className="label-lg" style={{ margin: 0 }}>{title}</h3>
      <span className="body-sm" style={{ ...row, gap: 4, ...muted }}><span aria-hidden style={{ display: "flex" }}>{starIcon ?? "★"}</span>{ratingLabel}</span>
      <p style={{ margin: 0, ...row, gap: 8 }}><span className="label-lg">{price}</span>{showWasPrice && <s className="body-sm" style={muted}><span className="one-sr-only">Was </span>{was}</s>}</p>
      <button type="button" aria-pressed={added} onClick={() => setAdded(!added)} className="label-md" style={pill(!added)}>{added ? "Added" : "Add to cart"}</button>
    </article>
  );
}
