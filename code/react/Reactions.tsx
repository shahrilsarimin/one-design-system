import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ReactionsProps = {
  /** Figma: State (variant) */
  state?: "default" | "picker-open";
};

/** One DS Reactions: quick emoji responses with counts; each is a named toggle, the picker is a menu. */
export function Reactions({ state = "default" }: ReactionsProps) {
  const [mine, setMine] = React.useState(""); const [open, setOpen] = React.useState(state === "picker-open"); const counts = [["👍", 4, "Thumbs up"], ["🎉", 2, "Celebrate"]];
  return (
    <div role="group" aria-label="Reactions" style={{ ...row, gap: 6, position: "relative" }}>
      {counts.map(([e, n, label]) => <button key={e as string} type="button" aria-pressed={mine === e} aria-label={`${label}, ${Number(n) + (mine === e ? 1 : 0)}`} onClick={() => setMine(mine === e ? "" : e as string)} className="label-sm" style={{ ...pill(mine === e), height: 32, gap: 4 }}><span aria-hidden>{e}</span>{Number(n) + (mine === e ? 1 : 0)}</button>)}
      <button type="button" aria-label="Add reaction" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...pill(), height: 32, width: 32, padding: 0, justifyContent: "center" }}><span aria-hidden>☺</span></button>
      {open && <div role="menu" aria-label="Pick a reaction" style={{ position: "absolute", top: "100%", marginTop: 6, ...card, padding: 6, ...row, gap: 2, boxShadow: "var(--elevation-3)" }}>{["👍", "❤️", "🎉", "👀"].map((e) => <button key={e} type="button" role="menuitem" aria-label={`React ${e}`} onClick={() => { setMine(e); setOpen(false); }} style={{ ...btnReset, width: 36, height: 36 }}>{e}</button>)}</div>}
    </div>
  );
}
