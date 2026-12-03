import { PROJECT_CARD_DEFAULTS, projectCardSoftRecipe } from "@bauhaus/core";
import type { ProjectCardSoftOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { ProjectCardBase } from "../../_base/ProjectCard/ProjectCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { TagSoft } from "../TagSoft/TagSoft";

export type ProjectCardSoftProps = ProjectCardSoftOwnProps &
  NativeViewExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Soft card with a tone header block and black-and-white media (media greyscale needs Android 12+; iOS shows it in colour). One link. */
export function ProjectCardSoft({ tone = PROJECT_CARD_DEFAULTS.soft.tone, tag, ...rest }: ProjectCardSoftProps) {
  return (
    <ProjectCardBase
      {...rest}
      recipe={projectCardSoftRecipe({ tone })}
      tag={tag && ((p) => <TagSoft {...p} tone={tag.tone ?? PROJECT_CARD_DEFAULTS.soft.tagTone}>{tag.label}</TagSoft>)}
    />
  );
}
