import { audioPlayerSwissRecipe } from "@bauhaus/core";
import { AudioPlayerBase, type AudioPlayerProps } from "../../_base/AudioPlayer/AudioPlayerBase";

export type AudioPlayerSwissProps = AudioPlayerProps;

const recipe = audioPlayerSwissRecipe();

/** Swiss audio player with a square outlined play button, hairline track and square thumb. UI only. */
export function AudioPlayerSwiss(props: AudioPlayerSwissProps) {
  return <AudioPlayerBase {...props} recipe={recipe} />;
}
