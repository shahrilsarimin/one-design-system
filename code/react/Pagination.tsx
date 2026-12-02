import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type PaginationProps = {
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Range (text) */
  range?: string;
};

/** One DS Pagination: moves through pages; the current page is aria-current and the range is stated. */
export function Pagination({ state = "default", showIcon = true, icon, range = "1–20 of 96" }: PaginationProps) {
  const [page, setPage] = React.useState(1);
  return (
    <nav aria-label="Pagination" style={{ ...row, opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <button type="button" aria-label="Previous page" disabled={page === 1 || state === "disabled"} onClick={() => setPage(page - 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>‹</span></button>
      {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`} disabled={state === "disabled"} onClick={() => setPage(n)} className="label-md" style={{ ...pill(n === page), width: 40, padding: 0, justifyContent: "center" }}>{n}</button>)}
      <button type="button" aria-label="Next page" disabled={page === 5 || state === "disabled"} onClick={() => setPage(page + 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>{showIcon && icon ? icon : "›"}</span></button>
      <span className="body-sm" style={{ marginLeft: 8, ...muted }}>{range}</span>
    </nav>
  );
}
