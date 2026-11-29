import { ButtonSwiss, Composition, ProjectCardSwiss, SectionLabel, Shape, TagSwiss, TopBarSwiss } from "bauhaus-react";
import { PORTFOLIO } from "../content";
import { stay } from "../stay";

/** Studio portfolio in Swiss: hairline cells, one ruled grid, ink and paper with a single red square. */
export function PortfolioSwiss() {
  return (
    <>
      <TopBarSwiss
        brand={PORTFOLIO.brand}
        meta={[...PORTFOLIO.meta]}
        action={<ButtonSwiss size="sm">{PORTFOLIO.action}</ButtonSwiss>}
      />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 px-4 py-10 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-4">
            <SectionLabel marker="W" className="text-bh-ink" />
            <TagSwiss>{PORTFOLIO.label}</TagSwiss>
          </div>
          <h2 className="max-w-3xl font-bh-grotesk text-5xl leading-[0.95] tracking-[-0.03em] md:text-7xl">{PORTFOLIO.heading}</h2>
          <div className="grid gap-px sm:grid-cols-2">
            {PORTFOLIO.projects.map((p) => (
              <ProjectCardSwiss
                key={p.title}
                href="#"
                onClick={stay}
                initial={p.initial}
                title={p.title}
                description={p.description}
                tag={{ label: p.tag }}
                headingLevel={3}
              />
            ))}
          </div>
        </div>
        <Composition
          cols={2}
          rows={3}
          data-testid="portfolio-art"
          className="aspect-[2/3] w-full max-w-xs self-start border border-bh-ink lg:col-span-4 lg:max-w-none"
          cells={[
            { col: 1, row: 1, colSpan: 2, node: <Shape kind="bar" color="ink" /> },
            { col: 1, row: 2, node: <Shape kind="square" color="red" /> },
            { col: 2, row: 2, node: <Shape kind="quarter" color="ink" rotate={90} /> },
            { col: 1, row: 3, colSpan: 2, node: <Shape kind="half" color="ink" /> },
          ]}
        />
      </div>
    </>
  );
}
