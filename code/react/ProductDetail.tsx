import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, Section } from "./_parts";
import { Button } from "./Button";
import { TextField } from "./TextField";
import { TextArea } from "./TextArea";
import { Checkbox } from "./Checkbox";
import { SearchField } from "./SearchField";
import { StatTile } from "./StatTile";
import { FeatureCard } from "./FeatureCard";
import { PricingCard } from "./PricingCard";
import { Accordion } from "./Accordion";
import { TestimonialCard } from "./TestimonialCard";
import { LogoCloud } from "./LogoCloud";
import { AudioPlayer } from "./AudioPlayer";
import { TopNavigation } from "./TopNavigation";
import { Sidebar } from "./Sidebar";
import { DataTable } from "./DataTable";
import { BookingSlotGrid } from "./BookingSlotGrid";
import { PostCard } from "./PostCard";
import { ProjectCard } from "./ProjectCard";
import { ReviewCard } from "./ReviewCard";
import { ReviewSummary } from "./ReviewSummary";
import { ComparisonCard } from "./ComparisonCard";
import { DeliverableRow } from "./DeliverableRow";
import { KanbanCard } from "./KanbanCard";
import { ChatMessage } from "./ChatMessage";
import { AIAnswer } from "./AIAnswer";
import { NotificationItem } from "./NotificationItem";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { Persona } from "./Persona";
import { Map } from "./Map";
import { Byline } from "./Byline";
import { PullQuote } from "./PullQuote";
import { TrustRow } from "./TrustRow";
import { RevenueHero } from "./RevenueHero";
import { ListItem } from "./ListItem";
import { Avatar } from "./Avatar";

export type ProductDetailProps = {
  /** Figma: Show eyebrow (boolean) */
  showEyebrow?: boolean;
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Reviews (text) */
  reviews?: string;
  /** Figma: Price (text) */
  price?: string;
  /** Figma: Description (text) */
  description?: string;
  /** Figma: Option label (text) */
  optionLabel?: string;
  /** Figma: Rating (text) */
  rating?: string;
};

/** One DS Product detail: one product with photos, price, rating, options and one add action; the price never hides. */
export function ProductDetail({ showEyebrow = true, eyebrow = "Retail", title = "Hair repair mask", reviews = "210 reviews", price = "RM 59", description = "A weekly mask for colour-treated hair. Leave on for 5 minutes.", optionLabel = "Size", rating = "4.8" }: ProductDetailProps) {
  return (
    <Section eyebrow={showEyebrow ? eyebrow : undefined}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--space-layout-sm)" }}>
        <div aria-hidden className="one-media-placeholder" data-label="Product photo" style={{ aspectRatio: "1", borderRadius: "var(--radius-lg)" }} />
        <div style={stack("var(--space-stack-md)")}><h1 className="heading-lg" style={{ margin: 0 }}>{title}</h1>
          <span className="body-sm" style={{ ...row, gap: 6 }}><span role="img" aria-label={`${rating} out of 5`}>★★★★★</span><span style={muted}>{reviews}</span></span>
          <span className="numeric-lg">{price}</span><p className="body-md" style={{ margin: 0, ...muted }}>{description}</p>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}><legend className="label-md" style={{ marginBottom: 8 }}>{optionLabel}</legend><div style={{ ...row, flexWrap: "wrap" }}>{["200 ml", "500 ml"].map((o, i) => <label key={o} className="label-md" style={{ ...pill(i === 0) }}><input type="radio" name="pd-size" defaultChecked={i === 0} className="one-sr-only" />{o}</label>)}</div></fieldset>
          <Button size="lg">Add to cart</Button></div></div>
    </Section>
  );
}
