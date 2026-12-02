import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type VideoPlayerProps = {
  /** Figma: State (variant) */
  state?: "paused" | "playing";
  /** Figma: Time (text) */
  time?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Volume icon (swap) */
  volumeIcon?: React.ReactNode;
  /** Figma: Fullscreen icon (swap) */
  fullscreenIcon?: React.ReactNode;
  title?: string;
};

/** One DS Video player: plays video with captions, mute and full screen as named controls; never autoplays with sound. */
export function VideoPlayer({ state = "paused", time = "0:42 / 3:10", icon, volumeIcon, fullscreenIcon, title = "Seri Studio tour" }: VideoPlayerProps) {
  const [playing, setPlaying] = React.useState(state === "playing"); const [cc, setCc] = React.useState(true);
  return (
    <figure style={{ margin: 0, position: "relative", aspectRatio: "16 / 9", borderRadius: "var(--radius-lg)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", overflow: "hidden" }}>
      <figcaption className="one-sr-only">{title}. Captions available.</figcaption>
      <div role="group" aria-label="Video controls" style={{ position: "absolute", left: 0, right: 0, bottom: 0, ...row, padding: 12 }}>
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{icon ?? (playing ? "❚❚" : "▶")}</span></button>
        <span className="label-sm">{time}</span><span style={{ flex: 1 }} />
        <button type="button" aria-label="Captions" aria-pressed={cc} onClick={() => setCc(!cc)} className="label-sm" style={{ ...btnReset, minWidth: 44, minHeight: 44 }}>CC</button>
        <button type="button" aria-label="Mute" style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{volumeIcon ?? "🔈"}</span></button>
        <button type="button" aria-label="Full screen" style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{fullscreenIcon ?? "⤢"}</span></button>
      </div>
    </figure>
  );
}
