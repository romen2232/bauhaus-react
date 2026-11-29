import { ButtonSoft, ProjectCardSoft, TagSoft, TopBarSoft } from "bauhaus-react";
import { PORTFOLIO } from "../content";
import { stay } from "../stay";

/** Studio portfolio in Soft: tonal bar, rounded tone cards, circles and pills on sand. */
export function PortfolioSoft() {
  return (
    <>
      <TopBarSoft
        className="rounded-bh-soft bg-bh-paper"
        brand={PORTFOLIO.brand}
        meta={[...PORTFOLIO.meta]}
        action={<ButtonSoft size="sm">{PORTFOLIO.action}</ButtonSoft>}
      />
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <TagSoft tone="neutral" className="self-start">
            {PORTFOLIO.label}
          </TagSoft>
          <h2 className="font-bh-display text-5xl font-normal leading-[0.95] tracking-[-0.02em] md:text-6xl">{PORTFOLIO.heading}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {PORTFOLIO.projects.map((p) => (
              <ProjectCardSoft
                key={p.title}
                href="#"
                onClick={stay}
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
          data-testid="portfolio-art"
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
