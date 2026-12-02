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

export type IntegrationOrbitProps = {
  /** Figma: Headline (text) */
  headline?: string;
  /** Figma: Message icon (swap) */
  messageIcon?: React.ReactNode;
  /** Figma: Camera icon (swap) */
  cameraIcon?: React.ReactNode;
  /** Figma: Calendar icon (swap) */
  calendarIcon?: React.ReactNode;
  /** Figma: Credit card icon (swap) */
  creditCardIcon?: React.ReactNode;
  /** Figma: Store icon (swap) */
  storeIcon?: React.ReactNode;
  /** Figma: Mail icon (swap) */
  mailIcon?: React.ReactNode;
  /** Figma: Phone icon (swap) */
  phoneIcon?: React.ReactNode;
  /** Figma: Globe icon (swap) */
  globeIcon?: React.ReactNode;
  /** Figma: Database icon (swap) */
  databaseIcon?: React.ReactNode;
};

/** One DS Integration orbit: shows what connects, arranged around the product; every icon has its name as text. */
export function IntegrationOrbit({ headline = "Works with your tools", messageIcon, cameraIcon, calendarIcon, creditCardIcon, storeIcon, mailIcon, phoneIcon, globeIcon, databaseIcon }: IntegrationOrbitProps) {
  const its: [string, React.ReactNode][] = [["Messaging", messageIcon ?? "✉"], ["Camera", cameraIcon ?? "◉"], ["Calendar", calendarIcon ?? "▦"], ["Cards", creditCardIcon ?? "▭"], ["Shop", storeIcon ?? "⌂"], ["Email", mailIcon ?? "@"], ["Phone", phoneIcon ?? "☎"], ["Website", globeIcon ?? "◍"], ["Data", databaseIcon ?? "≡"]];
  return (
    <Section center title={headline} body="Seri Studio connects to the tools you already use.">
      <ul aria-label="Integrations" style={{ listStyle: "none", margin: "0 auto", padding: 0, position: "relative", width: 320, height: 320 }}>
        <li aria-hidden style={{ position: "absolute", inset: 40, borderRadius: "50%", border: "1px dashed var(--color-border-default)" }} />
        {its.map(([l, ic], i) => { const a = (i / its.length) * Math.PI * 2; return <li key={l as string} style={{ position: "absolute", left: 160 + Math.cos(a) * 120 - 22, top: 160 + Math.sin(a) * 120 - 22, width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", ...card, padding: 0 }}><span aria-hidden>{ic}</span><span className="one-sr-only">{l}</span></li>; })}
        <li className="label-md" style={{ position: "absolute", left: 120, top: 140, width: 80, textAlign: "center" }}>Seri Studio</li>
      </ul>
    </Section>
  );
}
