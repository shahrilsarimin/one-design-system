import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type CarouselProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Slides (slot) */
  slides?: React.ReactNode;
};

/** One DS Carousel: browses a row of cards with Previous and Next; never autoplays important content, each slide says N of M. */
export function Carousel({ title = "Recent work", slides }: CarouselProps) {
  const [i, setI] = React.useState(0);
  return (
    <section aria-roledescription="carousel" aria-label={title} style={stack("var(--space-stack-sm)")}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 className="label-lg" style={{ margin: 0 }}>{title}</h2>
        <div style={row}><button type="button" aria-label="Previous slide" disabled={i === 0} onClick={() => setI(i - 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>‹</span></button><button type="button" aria-label="Next slide" disabled={i === 3} onClick={() => setI(i + 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>›</span></button></div></div>
      {slides ?? <div aria-live="polite" role="group" aria-roledescription="slide" aria-label={`${i + 1} of 4`} style={{ ...stone, height: 160, display: "grid", placeItems: "center" }} className="label-lg">Look {i + 1}</div>}
    </section>
  );
}
