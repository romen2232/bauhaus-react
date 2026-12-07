import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type AudioPlayerOwnProps = {
  /** URL of the audio file. */
  src: string;
  /** Track title; names the play/pause button ("Play {title}"). */
  title: string;
  /** Web: passed into `<audio>`, e.g. `<track kind="captions">`. Native: accepted, no effect. */
  children?: ReactNode;
  /**
   * Custom time readout; receives formatted strings (`"1:05"`, `"--:--"` before metadata loads).
   * The default shows both times; Soft sets the elapsed one as a big numeral.
   * @default "elapsed / total"
   */
  renderTime?: (t: { elapsed: string; total: string }) => ReactNode;
  /** New in 0.8: controlled play state. Web ignores it: the `<audio>` element is the source of truth. */
  playing?: boolean;
  /** New in 0.8: controlled position, in seconds. Web ignores it. */
  currentTime?: number;
  /** New in 0.8: length in seconds. Web ignores it. */
  duration?: number;
  /** New in 0.8: called when the play button asks for a change. */
  onPlayingChange?: (playing: boolean) => void;
  /** New in 0.8: called when the scrubber asks to seek. */
  onSeek?: (seconds: number) => void;
};

export const AUDIO_GLYPH = { play: "▶", pause: "❚❚" } as const;
export const SEEK_LABEL = "Seek";
/** Seconds per accessibility increment on native: one-second steps make seeking through a song unusable. */
export const NATIVE_SEEK_STEP = 5;

export type AudioPlayerSlots = "root" | "play" | "scrubber" | "track" | "trackLine" | "thumb" | "time";
export type AudioPlayerRecipe = Recipe<AudioPlayerSlots>;
export type AudioPlayerSoftRecipe = Recipe<AudioPlayerSlots | "bigTime" | "smallTime">;
