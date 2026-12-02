import * as React from "react";

export type TaskItemProps = { title: string; done: boolean; onToggle: (done: boolean) => void; due?: string; overdue?: boolean; owner?: React.ReactNode; tag?: React.ReactNode };

/** One DS Task item: a list row with a native checkbox. Overdue is said in words, never by colour alone. Render inside a <ul>. */
export function TaskItem({ title, done, onToggle, due, overdue, owner, tag }: TaskItemProps) {
  const id = React.useId();
  return (
    <li style={{ display: "flex", alignItems: "center", gap: "var(--space-inline-md)", minHeight: "var(--platform-touch-target)", padding: "var(--space-inset-sm) 0", borderBottom: "1px solid var(--color-border-subtle)", listStyle: "none" }}>
      <input id={id} type="checkbox" checked={done} onChange={(e) => onToggle(e.target.checked)} style={{ width: 20, height: 20, accentColor: "var(--color-action-primary-bg)" }} />
      <label htmlFor={id} style={{ flex: 1, display: "grid", gap: 2 }}>
        <span className="body-md" style={{ textDecoration: done ? "line-through" : undefined, color: done ? "var(--color-text-secondary)" : "var(--color-text-primary)" }}>{title}</span>
        {due && <span className="body-sm" style={{ color: overdue && !done ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{overdue && !done ? `Overdue · due ${due}` : `Due ${due}`}</span>}
      </label>
      {tag}{owner}
    </li>
  );
}
