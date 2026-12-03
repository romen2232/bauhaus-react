import { projectCardSwissRecipe } from "@bauhaus/core";
import type { ProjectCardSwissOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { ProjectCardBase } from "../../_base/ProjectCard/ProjectCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { TagSwiss } from "../TagSwiss/TagSwiss";

export type ProjectCardSwissProps = ProjectCardSwissOwnProps &
  NativeViewExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Swiss ruled card with a giant muted initial. One link; the initial darkens and the title underlines while it is pressed. */
export function ProjectCardSwiss({ tag, ...rest }: ProjectCardSwissProps) {
  return (
    <ProjectCardBase
      includeVisibleTextInName {...rest}
      recipe={projectCardSwissRecipe()}
      tag={tag && ((p) => <TagSwiss {...p}>{tag.label}</TagSwiss>)}
    />
  );
}
