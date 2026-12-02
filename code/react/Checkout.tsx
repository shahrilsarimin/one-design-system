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

export type CheckoutProps = {
  /** Figma: Pay button (text) */
  payButton?: string;
  /** Figma: Credit card icon (swap) */
  creditCardIcon?: React.ReactNode;
  /** Figma: Landmark icon (swap) */
  landmarkIcon?: React.ReactNode;
  /** Figma: Wallet icon (swap) */
  walletIcon?: React.ReactNode;
  /** Figma: Shield check icon (swap) */
  shieldCheckIcon?: React.ReactNode;
  /** Figma: Summary title (text) */
  summaryTitle?: string;
  /** Figma: Secure note (text) */
  secureNote?: string;
};

/** One DS Checkout: pay for a booking: method choice, one pay button that restates the amount, and an order summary beside it. */
export function Checkout({ payButton = "Pay RM 50.00", creditCardIcon, landmarkIcon, walletIcon, shieldCheckIcon, summaryTitle = "Your booking", secureNote = "Payments are encrypted. We never store your card." }: CheckoutProps) {
  return (
    <main style={{ padding: "var(--space-inset-lg)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "var(--space-layout-sm)" }}>
      <form onSubmit={(e) => e.preventDefault()} aria-labelledby="co-t" style={stack("var(--space-stack-md)")}>
        <h1 id="co-t" className="heading-md" style={{ margin: 0 }}>Pay deposit</h1>
        <fieldset style={{ border: 0, margin: 0, padding: 0, ...stack("8px") }}><legend className="label-md" style={{ marginBottom: 8 }}>Payment method</legend>{([["Card", creditCardIcon ?? "▭"], ["Online banking", landmarkIcon ?? "▥"], ["E-wallet", walletIcon ?? "◫"]] as [string, React.ReactNode][]).map(([m, ic], i) => <label key={m} className="body-md" style={{ ...card, ...row }}><input type="radio" name="pm" defaultChecked={i === 0} /><span aria-hidden>{ic}</span>{m}</label>)}</fieldset>
        <Button type="submit" size="lg">{payButton}</Button>
        <span className="body-xs" style={{ ...row, gap: 6, ...muted }}><span aria-hidden>{shieldCheckIcon ?? "✓"}</span>{secureNote}</span>
      </form>
      <aside aria-labelledby="co-s" style={{ ...stone, ...stack("var(--space-stack-sm)") }}><h2 id="co-s" className="label-lg" style={{ margin: 0 }}>{summaryTitle}</h2>
        <dl className="body-sm" style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}><dt>Haircut and colour</dt><dd style={{ margin: 0 }}>RM 225.00</dd><dt>Pay now (deposit)</dt><dd style={{ margin: 0 }}>RM 50.00</dd><dt>Pay at the studio</dt><dd style={{ margin: 0 }}>RM 175.00</dd></dl>
        <TrustRow type="guarantee" /></aside>
    </main>
  );
}
