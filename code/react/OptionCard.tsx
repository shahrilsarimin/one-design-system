import * as React from "react";

export type OptionCardProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { control?: "radio" | "checkbox"; title: string; description?: string; meta?: string };

/** One DS Option card: the whole card is the hit area for a native radio or checkbox (Radio for one choice, Checkbox for many). Selected shows a 2 px ink edge. Use Select for more than 6. */
export const OptionCard = React.forwardRef<HTMLInputElement, OptionCardProps>(function OptionCard({ control = "radio", title, description, meta, checked, disabled, id, ...rest }, ref) {
  const auto = React.useId(); const iid = id ?? auto;
  return (
    <label htmlFor={iid} style={{ display: "flex", gap: "var(--space-inline-md)", alignItems: "flex-start", padding: "var(--space-inset-md)", borderRadius: "var(--radius-lg)", background: "var(--color-surface-base)",
      boxShadow: checked ? "inset 0 0 0 2px var(--color-text-primary)" : "inset 0 0 0 1px var(--color-border-default)", opacity: disabled ? "var(--opacity-disabled)" : undefined, cursor: disabled ? "not-allowed" : "pointer" }}>
      <input ref={ref} id={iid} type={control} checked={checked} disabled={disabled} aria-describedby={description ? `${iid}-d` : undefined} {...rest} style={{ width: 20, height: 20, margin: 2, accentColor: "var(--color-action-primary-bg)" }} />
      <span style={{ display: "grid", gap: "var(--space-stack-xs)", flex: 1 }}>
        <span style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-inline-md)" }}><span className="label-lg">{title}</span>{meta && <span className="label-md">{meta}</span>}</span>
        {description && <span id={`${iid}-d`} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{description}</span>}
      </span>
    </label>
  );
});
OptionCard.displayName = "OptionCard";
