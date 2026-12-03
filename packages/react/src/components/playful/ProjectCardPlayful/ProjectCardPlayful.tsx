import { PROJECT_CARD_DEFAULTS, projectCardPlayfulRecipe } from "@bauhaus/core";
import type { ProjectCardPlayfulOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { ProjectCardBase } from "../../_base/ProjectCard/ProjectCardBase.js";
import { TagPlayful } from "../TagPlayful/TagPlayful.js";

export type ProjectCardPlayfulProps = Omit<ComponentProps<"a">, "title" | "media"> & ProjectCardPlayfulOwnProps;

/** Full-bleed color card with a giant initial; the whole card is one link. */
export function ProjectCardPlayful({
  color = PROJECT_CARD_DEFAULTS.playful.color,
  tag,
  ...props
}: ProjectCardPlayfulProps) {
  const r = projectCardPlayfulRecipe({ color });
  return (
    <ProjectCardBase
      {...props}
      tag={
        tag && (
          // `self-start` is a web literal: the shared SELF table has no `start`, so a lone Tag's classes stay as they were.
          <TagPlayful color={tag.color ?? PROJECT_CARD_DEFAULTS.playful.tagColor} className={cn(toClassName(r.tag), "self-start")}>
            {tag.label}
          </TagPlayful>
        )
      }
      classes={{
        root: toClassName(r.root),
        initial: toClassName(r.initial),
        title: toClassName(r.title),
        description: toClassName(r.description),
        media: toClassName(r.media),
        arrow: toClassName(r.arrow),
      }}
    />
  );
}
