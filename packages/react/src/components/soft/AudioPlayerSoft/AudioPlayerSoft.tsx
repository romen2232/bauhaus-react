"use client";
import { audioPlayerSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { AudioPlayerBase, type AudioPlayerBaseProps } from "../../_base/AudioPlayer/AudioPlayerBase.js";

export type AudioPlayerSoftProps = Omit<AudioPlayerBaseProps, "classes">;

const r = audioPlayerSoftRecipe();

// Web-only literals stay appended: the grid layout, the `before:` track bar, the thumb placement and the focus colour.
const CLASSES = {
  root: cn(toClassName(r.root), "grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-6"),
  play: cn(toClassName(r.play), "focus-visible:outline-bh-paper"),
  scrubber: toClassName(r.scrubber),
  // The thumb (16px) sits at top-1 in the 24px track, so both centre on the 4px bar at top-2.5.
  track: cn(toClassName(r.track), "before:absolute before:inset-x-0 before:top-2.5 before:h-1 before:rounded-full before:bg-bh-muted"),
  thumb: cn(
    toClassName(r.thumb),
    "top-1 data-[focus-visible]:outline-solid data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-bh-paper",
  ),
  time: cn(toClassName(r.time), "col-span-2"),
};
const BIG = toClassName(r.bigTime);
const SMALL = toClassName(r.smallTime);

/** Soft audio player: charcoal panel, round paper play button, and the elapsed time as a big numeral (BasicMobile) unless `renderTime` replaces it. */
export function AudioPlayerSoft({ renderTime = defaultRenderTime, ...props }: AudioPlayerSoftProps) {
  return <AudioPlayerBase {...props} classes={CLASSES} renderTime={renderTime} />;
}

const defaultRenderTime: NonNullable<AudioPlayerBaseProps["renderTime"]> = ({ elapsed, total }) => (
  <>
    <span className={BIG}>{elapsed}</span>
    <span className={SMALL}>/ {total}</span>
  </>
);
