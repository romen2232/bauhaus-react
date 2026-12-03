import { audioPlayerPlayfulRecipe } from "@bauhaus/core";
import { AudioPlayerBase, type AudioPlayerProps } from "../../_base/AudioPlayer/AudioPlayerBase";

export type AudioPlayerPlayfulProps = AudioPlayerProps;

const recipe = audioPlayerPlayfulRecipe();

/** Audio player with a round ink play button and a yellow square scrubber thumb (BasicMobile). UI only. */
export function AudioPlayerPlayful(props: AudioPlayerPlayfulProps) {
  return <AudioPlayerBase {...props} recipe={recipe} />;
}
