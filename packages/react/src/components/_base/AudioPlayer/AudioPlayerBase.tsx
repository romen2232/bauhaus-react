"use client";
import { AUDIO_GLYPH, SEEK_LABEL, useAudioPlayer, type AudioPlayerOwnProps } from "@bauhaus/core";
import { useCallback, useRef, useState, type Ref } from "react";
import { mergeProps, useFocusRing, useHover, useNumberFormatter, useSlider, useSliderThumb, VisuallyHidden } from "react-aria";
import { useSliderState, type SliderState } from "react-stately";
import { cn } from "../../../lib/cn.js";

export type AudioPlayerBaseClasses = {
  root: string;
  play: string;
  scrubber: string;
  track: string;
  thumb: string;
  time: string;
};

export type AudioPlayerBaseProps = Pick<AudioPlayerOwnProps, "src" | "title" | "children" | "renderTime" | "onPlayingChange" | "onSeek" | "playing" | "currentTime" | "duration"> & {
  /** The underlying `<audio>` element. */
  ref?: Ref<HTMLAudioElement>;
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  classes: AudioPlayerBaseClasses;
};

const assignRef = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
};

/** The seek thumb. Sets the same `data-*` states React Aria Components did, so skins select them as before. */
function SeekThumb({ state, trackRef, className }: { state: SliderState; trackRef: React.RefObject<HTMLDivElement | null>; className: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { thumbProps, inputProps, isDragging } = useSliderThumb({ index: 0, trackRef, inputRef }, state);
  const { focusProps, isFocusVisible } = useFocusRing();
  const { hoverProps, isHovered } = useHover({});
  return (
    <div
      {...mergeProps(thumbProps, hoverProps)}
      className={className}
      style={{ position: "absolute", left: `${state.getThumbPercent(0) * 100}%`, transform: "translateX(-50%)", touchAction: "none" }}
      data-dragging={isDragging || undefined}
      data-focus-visible={isFocusVisible || undefined}
      data-hovered={isHovered || undefined}
    >
      <VisuallyHidden>
        <input ref={inputRef} {...mergeProps(inputProps, focusProps)} />
      </VisuallyHidden>
    </div>
  );
}

/** Internal: native `<audio>` with a play/pause button, a React Aria seek slider and elapsed/total time. */
export function AudioPlayerBase({ src, title, children, renderTime, onPlayingChange, onSeek, ref, className, classes }: AudioPlayerBaseProps) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(Number.NaN);

  const setAudio = useCallback(
    (el: HTMLAudioElement | null) => {
      audio.current = el;
      assignRef(ref, el);
    },
    [ref],
  );

  // The element stays the source of truth: it feeds `useAudioPlayer` as controlled values, and `playing`
  // follows the media's own events, so pauses from the ref, media keys or a refused play() (autoplay
  // policy, bad src) keep the button honest.
  const player = useAudioPlayer({
    title,
    playing,
    currentTime: current,
    duration,
    onPlayingChange: (next) => {
      onPlayingChange?.(next);
      const el = audio.current;
      if (!el) return;
      if (next) el.play()?.catch(() => setPlaying(false));
      else el.pause();
    },
    onSeek: (seconds) => {
      if (audio.current) audio.current.currentTime = seconds;
      setCurrent(seconds);
      onSeek?.(seconds);
    },
  });

  const numberFormatter = useNumberFormatter();
  const state = useSliderState({
    minValue: 0,
    maxValue: player.max,
    step: 1,
    numberFormatter,
    value: [player.value],
    onChange: ([v]) => player.seek(v!),
  });
  const { groupProps, trackProps } = useSlider({ "aria-label": SEEK_LABEL, minValue: 0, maxValue: player.max, step: 1 }, state, trackRef);

  return (
    <div className={cn(classes.root, className)}>
      <audio
        ref={setAudio}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onEmptied={() => {
          setPlaying(false);
          setCurrent(0);
          setDuration(Number.NaN);
        }}
      >
        {children}
      </audio>
      <button type="button" className={classes.play} onClick={player.toggle}>
        <span aria-hidden="true">{player.playing ? AUDIO_GLYPH.pause : AUDIO_GLYPH.play}</span>
        <span className="sr-only">{player.playLabel}</span>
      </button>
      <div {...groupProps} className={classes.scrubber}>
        <div {...trackProps} ref={trackRef} className={classes.track}>
          <SeekThumb state={state} trackRef={trackRef} className={classes.thumb} />
        </div>
      </div>
      <span className={classes.time}>{renderTime ? renderTime({ elapsed: player.elapsed, total: player.total }) : `${player.elapsed} / ${player.total}`}</span>
    </div>
  );
}
