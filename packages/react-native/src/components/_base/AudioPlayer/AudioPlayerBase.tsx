import type { AudioPlayerOwnProps, AudioPlayerRecipe } from "@bauhaus/core";
import { AUDIO_GLYPH, useAudioPlayer } from "@bauhaus/core";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { Scrubber } from "./Scrubber";

/** `src` and `children` are accepted so the props match web, but native has no audio engine: they have no effect. */
export type AudioPlayerProps = AudioPlayerOwnProps & NativeViewExtras & NativeRefExtras;

export type AudioPlayerBaseProps = AudioPlayerProps & {
  recipe: AudioPlayerRecipe;
  /** Soft: the play button and scrubber share a row, and the time sits underneath. */
  stacked?: boolean;
  /** Text colour of the time, which web inherits from the root. */
  renderDefaultTime?: (t: { elapsed: string; total: string }, rootColor: string | undefined) => ReactNode;
};

/**
 * Internal: UI only. The app drives it with `playing`, `currentTime`, `duration`, `onPlayingChange` and
 * `onSeek` from whatever audio library it uses.
 */
export function AudioPlayerBase({
  title,
  renderTime,
  playing,
  currentTime,
  duration,
  onPlayingChange,
  onSeek,
  recipe,
  stacked,
  renderDefaultTime,
  style,
  testID,
  ref,
}: AudioPlayerBaseProps) {
  const player = useAudioPlayer({ title, playing, currentTime, duration, onPlayingChange, onSeek });
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();
  const rest = { pressed: false, reducedMotion };
  const root = toStyle(recipe.root, rest);
  const play = toStyle(recipe.play, { pressed, reducedMotion });
  const time = toStyle(recipe.time, rest);
  const rootColor = root.label.color as string | undefined;

  const readout = { elapsed: player.elapsed, total: player.total };
  const content = renderTime ? renderTime(readout) : renderDefaultTime ? renderDefaultTime(readout, rootColor) : `${player.elapsed} / ${player.total}`;

  const controls = (
    <>
      {play.shadow && <View pointerEvents="none" style={play.shadow} />}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={player.playLabel}
        onPress={player.toggle}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={play.container}
      >
        <Text style={play.label} {...HIDDEN}>
          {player.playing ? AUDIO_GLYPH.pause : AUDIO_GLYPH.play}
        </Text>
      </Pressable>
      <Scrubber
        value={player.value}
        max={player.max}
        elapsed={player.elapsed}
        total={player.total}
        onSeek={player.seek}
        testID={testID}
        styles={{
          scrubber: toStyle(recipe.scrubber, rest).container,
          track: toStyle(recipe.track, rest).container,
          trackLine: toStyle(recipe.trackLine, rest).container,
          thumb: toStyle(recipe.thumb, rest).container,
        }}
      />
    </>
  );
  const timeView = <View style={time.container}>{labelChildren(content, [{ color: rootColor }, time.label])}</View>;

  return (
    <View ref={ref} testID={testID} style={[root.container, style]}>
      {stacked ? <View style={{ flexDirection: "row", alignItems: "center", columnGap: 16 }}>{controls}</View> : controls}
      {timeView}
    </View>
  );
}
