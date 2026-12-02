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

export type OnboardingFlowProps = {
  /** Figma: Step (variant) */
  step?: "business-type" | "services" | "opening-hours";
  /** Figma: Step description (text) */
  stepDescription?: string;
  /** Figma: Check icon (swap) */
  checkIcon?: React.ReactNode;
};

/** One DS Onboarding flow: first-run setup in 3 short steps with progress, Back and Continue; each step asks one thing. */
export function OnboardingFlow({ step = "business-type", stepDescription = "This helps us suggest services and prices.", checkIcon }: OnboardingFlowProps) {
  const steps = ["Business type", "Services", "Opening hours"]; const cur = step === "services" ? 1 : step === "opening-hours" ? 2 : 0;
  return (
    <main style={{ maxWidth: 560, padding: "var(--space-inset-lg)", ...stack("var(--space-stack-md)") }}>
      <ol aria-label="Setup steps" style={{ listStyle: "none", margin: 0, padding: 0, ...row }}>{steps.map((s, i) => <li key={s} aria-current={i === cur ? "step" : undefined} className="label-sm" style={{ ...row, gap: 6, ...(i > cur ? muted : {}) }}><span aria-hidden style={{ width: 22, height: 22, borderRadius: "50%", display: "grid", placeItems: "center", background: i <= cur ? "var(--color-text-primary)" : "var(--color-surface-sunken)", color: i <= cur ? "var(--color-text-inverse)" : undefined }}>{i < cur ? (checkIcon ?? "✓") : i + 1}</span>{s}</li>)}</ol>
      <h1 className="heading-md" style={{ margin: 0 }}>{steps[cur]}</h1><p className="body-md" style={{ margin: 0, ...muted }}>{stepDescription}</p>
      {cur === 0 ? <div role="radiogroup" aria-label="Business type" style={stack("8px")}>{["Hair salon", "Barber", "Spa", "Nail studio"].map((b, i) => <label key={b} className="body-md" style={{ ...card, ...row }}><input type="radio" name="biz" defaultChecked={i === 0} />{b}</label>)}</div>
        : cur === 1 ? <div style={stack("8px")}><TextField label="Service name" defaultValue="Haircut" /><TextField label="Price (RM)" defaultValue="45" inputMode="decimal" /></div>
        : <div style={stack("8px")}><TextField label="Opens" defaultValue="10:00" /><TextField label="Closes" defaultValue="20:00" /></div>}
      <div style={{ ...row, justifyContent: "space-between" }}><Button variant="ghost" disabled={cur === 0}>Back</Button><Button>{cur === 2 ? "Finish setup" : "Continue"}</Button></div>
    </main>
  );
}
