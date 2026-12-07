import { audioPlayerSoftRecipe } from "@bauhaus/core";
import { Text } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import { AudioPlayerBase, type AudioPlayerProps } from "../../_base/AudioPlayer/AudioPlayerBase";

export type AudioPlayerSoftProps = AudioPlayerProps;

const recipe = audioPlayerSoftRecipe();
const rest = { pressed: false, reducedMotion: false };
const big = toStyle(recipe.bigTime, rest).label;
const small = toStyle(recipe.smallTime, rest).label;

/** Soft audio player: charcoal panel, round paper play button, and the elapsed time as a big numeral (BasicMobile) unless `renderTime` replaces it. UI only. */
export function AudioPlayerSoft(props: AudioPlayerSoftProps) {
  return (
    <AudioPlayerBase
      {...props}
      recipe={recipe}
      stacked
      renderDefaultTime={({ elapsed, total }, color) => (
        <>
          <Text style={[{ color }, big]}>{elapsed}</Text>
          <Text style={small}>/ {total}</Text>
        </>
      )}
    />
  );
}
