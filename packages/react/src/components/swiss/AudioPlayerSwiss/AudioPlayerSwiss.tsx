"use client";
import { audioPlayerSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { AudioPlayerBase, type AudioPlayerBaseProps } from "../../_base/AudioPlayer/AudioPlayerBase.js";

export type AudioPlayerSwissProps = Omit<AudioPlayerBaseProps, "classes">;

const r = audioPlayerSwissRecipe();

// Web-only literals stay appended: the hairline is drawn with `before:`, the thumb is placed by the slider.
const CLASSES = {
  root: toClassName(r.root),
  play: toClassName(r.play),
  scrubber: toClassName(r.scrubber),
  track: cn(toClassName(r.track), "before:absolute before:inset-x-0 before:top-3 before:h-px before:bg-bh-ink"),
  thumb: cn(
    toClassName(r.thumb),
    "top-1.5 data-[focus-visible]:outline-solid data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-bh-ink",
  ),
  time: toClassName(r.time),
};

/** Swiss audio player with a square outlined play button, hairline track and square thumb. */
export function AudioPlayerSwiss(props: AudioPlayerSwissProps) {
  return <AudioPlayerBase {...props} classes={CLASSES} />;
}
