"use client";
import { audioPlayerPlayfulRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { AudioPlayerBase, type AudioPlayerBaseProps } from "../../_base/AudioPlayer/AudioPlayerBase.js";

export type AudioPlayerPlayfulProps = Omit<AudioPlayerBaseProps, "classes">;

const r = audioPlayerPlayfulRecipe();

// Web-only literals stay appended: the line is drawn with `before:`, the thumb is placed by the slider.
const CLASSES = {
  root: toClassName(r.root),
  play: toClassName(r.play),
  scrubber: toClassName(r.scrubber),
  track: cn(toClassName(r.track), "before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-bh-ink"),
  // The thumb (16px) sits at top-1 in the 24px track, so both centre on the bar.
  thumb: cn(
    toClassName(r.thumb),
    "top-1 data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-bh-ink",
  ),
  time: toClassName(r.time),
};

/** Audio player with a round ink play button and a yellow square scrubber thumb (BasicMobile). */
export function AudioPlayerPlayful(props: AudioPlayerPlayfulProps) {
  return <AudioPlayerBase {...props} classes={CLASSES} />;
}
