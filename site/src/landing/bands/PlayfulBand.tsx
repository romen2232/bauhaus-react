import { Composition, ProjectCardPlayful, Shape, TagPlayful, TopBarPlayful } from "bauhaus-react";
import { Link } from "react-router";

const stay = (e: { preventDefault(): void }) => e.preventDefault();

/** The library introducing itself, built only from Playful components. Sharp corners and circles. */
export function PlayfulBand({ large }: { large: boolean }) {
  return (
    <section aria-label="Playful" data-size={large ? "large" : "normal"} className="overflow-hidden border-b-2 border-bh-ink bg-bh-paper">
      <TopBarPlayful
        brand="bauhaus-react"
        meta={["Playful look", "Web", "React Native"]}
        action={
          <Link to="/docs/getting-started/install" className="underline underline-offset-4">
            Install
          </Link>
        }
      />
      <div className={`grid grid-cols-[minmax(0,1fr)] gap-8 px-4 md:grid-cols-[1.2fr_1fr] md:px-8 ${large ? "py-20" : "py-10"}`}>
        <div className="flex flex-col gap-6">
          <TagPlayful tone="yellow">What is inside</TagPlayful>
          <h3 className="font-bh-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] md:text-7xl">
            Shapes that build an interface
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <ProjectCardPlayful href="#" onClick={stay} initial="C" title="Components" description="Buttons, forms, overlays and charts in three looks." tone="red" tag={{ label: "Web" }} headingLevel={3} />
            <ProjectCardPlayful href="#" onClick={stay} initial="N" title="Native" description="The same looks for React Native and Expo." tone="blue" tag={{ label: "Mobile" }} headingLevel={3} />
          </div>
        </div>
        <Composition
          cols={3}
          rows={3}
          className="aspect-square w-full border-2 border-bh-ink"
          cells={[
            { col: 1, row: 1, colSpan: 2, rowSpan: 2, node: <Shape kind="circle" color="blue" /> },
            { col: 3, row: 1, node: <Shape kind="square" color="red" /> },
            { col: 3, row: 2, node: <Shape kind="triangle" color="yellow" /> },
            { col: 1, row: 3, node: <Shape kind="quarter" color="ink" /> },
            { col: 2, row: 3, colSpan: 2, node: <Shape kind="bar" color="ink" /> },
          ]}
        />
      </div>
    </section>
  );
}
