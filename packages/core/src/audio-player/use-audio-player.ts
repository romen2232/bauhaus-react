import { useControlledState } from "react-stately/useControlledState";
import { formatTime } from "../time.ts";
import type { AudioPlayerOwnProps } from "./types.ts";

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * The play state and position of an audio player, controlled or not. The library plays no sound:
 * web feeds it from the `<audio>` element, native from the app's own audio library.
 * An unknown duration (`undefined`, `NaN`, `0`, `Infinity`, negative) gives `max === 0` and `total === "--:--"`.
 */
export function useAudioPlayer(p: Omit<AudioPlayerOwnProps, "src" | "children" | "renderTime">) {
  const [playing, setPlaying] = useControlledState(p.playing, false, p.onPlayingChange);
  const [currentTime, setCurrentTime] = useControlledState(p.currentTime, 0, p.onSeek);

  const known = p.duration !== undefined && Number.isFinite(p.duration) && p.duration > 0;
  const max = known ? (p.duration as number) : 0;
  const position = Number.isFinite(currentTime) && currentTime > 0 ? currentTime : 0;

  return {
    playing,
    value: clamp(position, 0, max),
    max,
    elapsed: formatTime(position),
    total: known ? formatTime(max) : "--:--",
    playLabel: `${playing ? "Pause" : "Play"} ${p.title}`,
    toggle: () => setPlaying(!playing),
    /** Ignores non-finite input and does nothing while the duration is unknown. */
    seek: (seconds: number) => {
      if (!Number.isFinite(seconds) || max === 0) return;
      setCurrentTime(clamp(seconds, 0, max));
    },
  };
}
