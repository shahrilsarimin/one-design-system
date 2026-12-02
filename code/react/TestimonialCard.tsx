import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type TestimonialCardProps = {
  /** Figma: Style (variant) */
  style?: "outlined" | "stone";
  /** Figma: Quote (text) */
  quote?: string;
  /** Figma: Name (text) */
  name?: string;
  /** Figma: Role (text) */
  role?: string;
  /** Figma: Quote icon (swap) */
  quoteIcon?: React.ReactNode;
};

/** One DS Testimonial card: one real quote with name and role (figure with blockquote and caption); no generic praise or stock photos. */
export function TestimonialCard({ style = "outlined", quote = "No-shows dropped by half in the first month.", name = "Nurul Huda", role = "Owner, Huda Hair", quoteIcon }: TestimonialCardProps) {
  return (
    <figure style={{ margin: 0, ...(style === "stone" ? stone : card), ...stack("var(--space-stack-md)") }}>
      <span aria-hidden style={{ display: "flex" }}>{quoteIcon ?? "“"}</span>
      <blockquote className="body-lg" style={{ margin: 0 }}>{quote}</blockquote>
      <figcaption className="body-sm"><strong>{name}</strong><br /><span style={muted}>{role}</span></figcaption>
    </figure>
  );
}
