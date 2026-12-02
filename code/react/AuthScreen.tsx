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

export type AuthScreenProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Divider label (text) */
  dividerLabel?: string;
};

/** One DS Auth screen: sign-in on its own page: one form, a social option, labelled fields with autocomplete, and a way to recover. */
export function AuthScreen({ title = "Sign in to Seri Studio", dividerLabel = "or" }: AuthScreenProps) {
  return (
    <main style={{ minHeight: 560, display: "grid", placeItems: "center", padding: "var(--space-inset-lg)", background: "var(--color-surface-sunken)" }}>
      <form onSubmit={(e) => e.preventDefault()} aria-labelledby="au-t" style={{ ...card, boxSizing: "border-box", width: "min(100%, 400px)", ...stack("var(--space-stack-md)") }}>
        <h1 id="au-t" className="heading-md" style={{ margin: 0 }}>{title}</h1>
        <Button type="button" variant="secondary">Continue with Google</Button>
        <div role="separator" aria-label={dividerLabel} style={{ ...row, gap: 12 }}><span aria-hidden style={{ flex: 1, height: 1, background: "var(--color-border-subtle)" }} /><span className="label-xs" style={muted}>{dividerLabel}</span><span aria-hidden style={{ flex: 1, height: 1, background: "var(--color-border-subtle)" }} /></div>
        <TextField label="Email" type="email" autoComplete="email" /><TextField label="Password" type="password" autoComplete="current-password" />
        <Button type="submit">Sign in</Button><a href="#" className="label-sm" style={{ textAlign: "center" }}>Forgot password?</a>
      </form>
    </main>
  );
}
