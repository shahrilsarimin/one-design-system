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

export type LegalPageProps = {

};

/** One DS Legal page: terms or policy text with its date, a table of contents, and numbered plain-language sections. */
export function LegalPage({  }: LegalPageProps) {
  return (
    <main style={{ maxWidth: "70ch", padding: "var(--space-layout-md) var(--layout-margin)", ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-lg" style={{ margin: 0 }}>Terms of service</h1><span className="body-sm" style={muted}>Last updated 1 December 2026</span>
      <nav aria-label="On this page"><ol className="body-sm" style={{ margin: 0, paddingLeft: 20 }}>{["Using Seri Studio", "Payments and deposits", "Cancellations"].map((s, i) => <li key={s}><a href={`#legal-${i}`}>{s}</a></li>)}</ol></nav>
      {[["Using Seri Studio", "You need an account to take bookings. Keep your password private."], ["Payments and deposits", "Deposits are held until the appointment and paid out the next working day."], ["Cancellations", "Customers can cancel up to 24 hours before for a full deposit refund."]].map(([t, b], i) => <section key={t} id={`legal-${i}`} aria-labelledby={`legal-${i}-h`} style={stack("8px")}><h2 id={`legal-${i}-h`} className="heading-sm" style={{ margin: 0 }}>{i + 1}. {t}</h2><p className="body-md" style={{ margin: 0 }}>{b}</p></section>)}
    </main>
  );
}
