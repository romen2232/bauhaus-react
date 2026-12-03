import { PROJECT_CARD_DEFAULTS, projectCardPlayfulRecipe } from "@bauhaus/core";
import type { ProjectCardPlayfulOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { ProjectCardBase } from "../../_base/ProjectCard/ProjectCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { TagPlayful } from "../TagPlayful/TagPlayful";

export type ProjectCardPlayfulProps = ProjectCardPlayfulOwnProps &
  NativeViewExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Full-bleed colour card with a giant initial. One link; pressing it lifts the card onto a large hard shadow. */
export function ProjectCardPlayful({ color = PROJECT_CARD_DEFAULTS.playful.color, tag, ...rest }: ProjectCardPlayfulProps) {
  return (
    <ProjectCardBase
      {...rest}
      recipe={projectCardPlayfulRecipe({ color })}
      tag={tag && ((p) => <TagPlayful {...p} color={tag.color ?? PROJECT_CARD_DEFAULTS.playful.tagColor}>{tag.label}</TagPlayful>)}
    />
  );
}
