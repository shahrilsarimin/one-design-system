import * as React from "react";
import { Switch } from "./Switch";

export type ConsentRowProps = { title: string; description: string; checked: boolean; onChange: (checked: boolean) => void; icon?: React.ReactNode; disabled?: boolean };

/** One DS Consent row: one permission and its purpose, with a Switch that applies at once. The switch is named by the title and described by the purpose. Optional consent is never pre-ticked. */
export function ConsentRow({ title, description, checked, onChange, icon, disabled }: ConsentRowProps) {
  const id = React.useId();
  return (
    <div style={{ display: "flex", gap: "var(--space-inline-md)", alignItems: "flex-start", padding: "var(--space-inset-md) 0" }}>
      {icon && <span aria-hidden style={{ display: "flex", color: "var(--color-text-secondary)", marginTop: 2 }}>{icon}</span>}
      <div style={{ flex: 1, display: "grid", gap: 2 }}>
        <span className="label-lg">{title}</span>
        <span id={`${id}-d`} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{description}</span>
      </div>
      <Switch label={title} aria-describedby={`${id}-d`} checked={checked} onChange={onChange} disabled={disabled} />
    </div>
  );
}
