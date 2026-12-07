import { ProjectCardSoft, TagSoft, TopBarSoft } from "bauhaus-react";
import { Link } from "react-router";
import { OVERVIEW } from "../content";
import { useProjects } from "./useProjects";

/** The library introducing itself in Soft: tonal bar, rounded tone cards, circles and pills on sand. */
export function OverviewSoft() {
  const projects = useProjects();
  return (
    <>
      <TopBarSoft
        className="rounded-bh-soft bg-bh-paper"
        brand={OVERVIEW.brand}
        meta={[...OVERVIEW.meta]}
        action={
          <Link to={OVERVIEW.action.to} className="underline underline-offset-4">
            {OVERVIEW.action.label}
          </Link>
        }
      />
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <TagSoft tone="neutral" className="self-start">
            {OVERVIEW.label}
          </TagSoft>
          <h2 className="font-bh-display text-5xl font-normal leading-[0.95] tracking-[-0.02em] md:text-6xl">{OVERVIEW.heading}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <ProjectCardSoft
                key={p.title}
                href={p.href}
                onClick={p.onClick}
                initial={p.initial}
                title={p.title}
                description={p.description}
                className="bg-bh-paper"
                tone="neutral"
                tag={{ label: p.tag }}
                headingLevel={3}
              />
            ))}
          </div>
        </div>
        <div
          data-testid="overview-art"
          aria-hidden="true"
          className="grid aspect-square w-full max-w-md grid-cols-3 grid-rows-3 gap-3 rounded-bh-soft bg-bh-paper p-3 lg:max-w-none"
        >
          <div className="col-span-2 row-span-2 aspect-square rounded-full bg-bh-charcoal" />
          <div className="aspect-square rounded-full bg-bh-sand" />
          <div className="aspect-square rounded-full bg-bh-charcoal/80" />
          <div className="aspect-square rounded-full bg-bh-sand" />
          <div className="aspect-square rounded-full bg-bh-charcoal" />
        </div>
      </div>
    </>
  );
}
