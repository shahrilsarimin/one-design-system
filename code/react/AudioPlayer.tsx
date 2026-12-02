import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type AudioPlayerProps = {
  /** Figma: State (variant) */
  state?: "paused" | "playing";
  /** Figma: Speed (text) */
  speed?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Download icon (swap) */
  downloadIcon?: React.ReactNode;
  title?: string;
};

/** One DS Audio player: plays a voice note or track with play, seek, speed and download; never autoplays. */
export function AudioPlayer({ state = "paused", speed = "1×", showIcon = true, icon, downloadIcon, title = "Voice note from Aisyah" }: AudioPlayerProps) {
  const [playing, setPlaying] = React.useState(state === "playing");
  return (
    <div role="group" aria-label={title} style={{ ...row, ...card, borderRadius: "var(--radius-pill)", padding: "6px 12px 6px 6px" }}>
      <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} style={{ ...pill(true), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>{showIcon && icon ? icon : playing ? "❚❚" : "▶"}</span></button>
      <input type="range" aria-label="Seek" min={0} max={100} defaultValue={30} style={{ flex: 1, accentColor: "var(--color-action-primary-bg)" }} />
      <button type="button" aria-label={`Playback speed ${speed}`} className="label-sm" style={{ ...btnReset, minWidth: 40 }}>{speed}</button>
      <a href="#" aria-label="Download" style={{ color: "inherit", display: "flex" }}><span aria-hidden>{downloadIcon ?? "↓"}</span></a>
    </div>
  );
}
