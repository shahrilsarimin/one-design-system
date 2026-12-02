import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type PricingCardProps = {
  /** Figma: Tier (variant) */
  tier?: "standard" | "featured";
  /** Figma: Price (text) */
  price?: string;
  /** Figma: Show description (boolean) */
  showDescription?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Features (slot) */
  features?: React.ReactNode;
  /** Figma: Show list price (boolean) */
  showListPrice?: boolean;
  /** Figma: List price (text) */
  listPrice?: string;
  /** Figma: Show guarantee (boolean) */
  showGuarantee?: boolean;
  /** Figma: Guarantee (text) */
  guarantee?: string;
  name?: string;
  description?: string;
};

/** One DS Pricing card: compares one plan: price with period, features, one action. Show the price, not 'Contact us', unless it truly varies. */
export function PricingCard({ tier = "standard", price = "RM 149", showDescription = true, icon, features, showListPrice = true, listPrice = "RM 199", showGuarantee = true, guarantee = "30-day refund, no questions", name = "Growth", description = "For a growing studio" }: PricingCardProps) {
  return (
    <article aria-label={name} style={{ ...card, ...stack("var(--space-stack-md)"), boxShadow: tier === "featured" ? "inset 0 0 0 2px var(--color-text-primary)" : card.boxShadow }}>
      <div style={stack("var(--space-stack-xs)")}>{tier === "featured" && <span className="label-xs" style={{ ...pill(true), height: 24, width: "fit-content" }}>Most popular</span>}<h3 className="label-lg" style={{ margin: 0 }}>{name}</h3>{showDescription && <span className="body-sm" style={muted}>{description}</span>}</div>
      <p style={{ margin: 0 }}><span className="numeric-lg">{price}</span><span className="body-sm" style={muted}> / month</span>{showListPrice && <> <s className="body-sm" style={muted}><span className="one-sr-only">was </span>{listPrice}</s></>}</p>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("var(--space-stack-xs)") }} className="body-sm">{features ?? ["Unlimited bookings", "Deposits and reminders", "AI receptionist"].map((f) => <li key={f} style={row}><span aria-hidden>{icon ?? "✓"}</span>{f}</li>)}</ul>
      <a href="#" className="label-md" style={{ ...pill(tier === "featured"), justifyContent: "center", textDecoration: "none" }}>Choose {name}</a>
      {showGuarantee && <span className="body-xs" style={muted}>{guarantee}</span>}
    </article>
  );
}
