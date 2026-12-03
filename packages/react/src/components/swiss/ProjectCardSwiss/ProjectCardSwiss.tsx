import { projectCardSwissRecipe } from "@bauhaus/core";
import type { ProjectCardSwissOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { ProjectCardBase } from "../../_base/ProjectCard/ProjectCardBase.js";
import { TagSwiss } from "../TagSwiss/TagSwiss.js";

export type ProjectCardSwissProps = Omit<ComponentProps<"a">, "title" | "media"> & ProjectCardSwissOwnProps;

/** Swiss ruled project card with a giant initial and colour-only emphasis. */
export function ProjectCardSwiss({ tag, ...props }: ProjectCardSwissProps) {
  const r = projectCardSwissRecipe();
  return (
    <ProjectCardBase
      includeVisibleTextInName
      {...props}
      tag={
        // `self-start` is a web literal: the shared SELF table has no `start`, so a lone Tag's classes stay as they were.
        tag && <TagSwiss className={cn(toClassName(r.tag), "self-start")}>{tag.label}</TagSwiss>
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
