import { PROJECT_CARD_DEFAULTS, projectCardSoftRecipe } from "@bauhaus/core";
import type { ProjectCardSoftOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ProjectCardBase } from "../../_base/ProjectCard/ProjectCardBase.js";
import { TagSoft } from "../TagSoft/TagSoft.js";

export type ProjectCardSoftProps = Omit<ComponentProps<"a">, "title" | "media"> & ProjectCardSoftOwnProps;

/** Soft card with a tone header block and black-and-white media; the whole card is one link. */
export function ProjectCardSoft({ tone = PROJECT_CARD_DEFAULTS.soft.tone, tag, ...props }: ProjectCardSoftProps) {
  const r = projectCardSoftRecipe({ tone });
  return (
    <ProjectCardBase
      {...props}
      tag={
        tag && (
          <TagSoft tone={tag.tone ?? PROJECT_CARD_DEFAULTS.soft.tagTone} className={toClassName(r.tag)}>
            {tag.label}
          </TagSoft>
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
