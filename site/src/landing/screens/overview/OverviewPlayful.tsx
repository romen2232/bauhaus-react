import { Composition, ProjectCardPlayful, Shape, TagPlayful, TopBarPlayful } from "bauhaus-react";
import { Link } from "react-router";
import { OVERVIEW } from "../content";
import { useProjects } from "./useProjects";

const TONES = ["red", "blue"] as const;

/** The library introducing itself in Playful: ruled top bar, fill-colour cards, a primary-shape composition. */
export function OverviewPlayful() {
  const projects = useProjects();
  return (
    <>
      <TopBarPlayful
        brand={OVERVIEW.brand}
        meta={[...OVERVIEW.meta]}
        action={
          <Link to={OVERVIEW.action.to} className="underline underline-offset-4">
            {OVERVIEW.action.label}
          </Link>
        }
      />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 px-4 py-10 md:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <TagPlayful tone="yellow" className="self-start">
            {OVERVIEW.label}
          </TagPlayful>
          <h2 className="font-bh-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] md:text-7xl">
            {OVERVIEW.heading}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCardPlayful
                key={p.title}
                href={p.href}
                onClick={p.onClick}
                initial={p.initial}
                title={p.title}
                description={p.description}
                tone={TONES[i % TONES.length]}
                tag={{ label: p.tag }}
                headingLevel={3}
              />
            ))}
          </div>
        </div>
        <Composition
          cols={3}
          rows={3}
          data-testid="overview-art"
          className="aspect-square w-full max-w-md border-2 border-bh-ink lg:max-w-none"
          cells={[
            { col: 1, row: 1, colSpan: 2, rowSpan: 2, node: <Shape kind="circle" color="blue" /> },
            { col: 3, row: 1, node: <Shape kind="square" color="red" /> },
            { col: 3, row: 2, node: <Shape kind="triangle" color="yellow" /> },
            { col: 1, row: 3, node: <Shape kind="quarter" color="ink" /> },
            { col: 2, row: 3, colSpan: 2, node: <Shape kind="bar" color="ink" /> },
          ]}
        />
      </div>
    </>
  );
}
