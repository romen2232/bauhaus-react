import type { ReactNode } from "react";
import { ButtonPlayful, ButtonSoft, ButtonSwiss, CardPlayful, CardSwiss, TagPlayful } from "bauhaus-react";
import { usePlatform } from "../../platform/PlatformContext";
import { CodeBlock } from "./CodeBlock";
import { H2, Page, P } from "./Prose";

const EXAMPLE = `{/* Square pieces from two looks share a row. The yellow tag is the one accent. */}
<div className="flex flex-wrap items-center gap-4">
  <TagPlayful tone="yellow" className="self-center">New</TagPlayful>
  <ButtonSwiss>Read</ButtonSwiss>
  <ButtonSwiss variant="outline">Archive</ButtonSwiss>
</div>

{/* Soft gets its own rounded container */}
<div className="rounded-bh-soft bg-bh-paper p-6">
  <ButtonSoft>Save</ButtonSoft>
  <ButtonSoft variant="outline">Cancel</ButtonSoft>
</div>`;

const NATIVE_EXAMPLE = `import { View } from "react-native";
import { ButtonSoft, ButtonSwiss, HEX, TagPlayful } from "bauhaus-react-native";

{/* Square pieces from two looks share a row. The yellow tag is the one accent. */}
<View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
  <TagPlayful tone="yellow">New</TagPlayful>
  <ButtonSwiss>Read</ButtonSwiss>
  <ButtonSwiss variant="outline">Archive</ButtonSwiss>
</View>

{/* Soft gets its own rounded container */}
<View style={{ borderRadius: 20, backgroundColor: HEX.paper, padding: 24, gap: 16 }}>
  <ButtonSoft>Save</ButtonSoft>
  <ButtonSoft variant="outline">Cancel</ButtonSoft>
</View>`;

const ROW = "flex flex-wrap items-center gap-4 p-6";
const PLAIN = `${ROW} border border-bh-rule bg-bh-paper-white`;
const GRID = "grid items-stretch gap-4 border border-bh-rule bg-bh-paper-white p-6";

type ExampleProps = {
  /** `do-<rule>` or `dont-<rule>`, with an optional suffix. */
  id: string;
  caption: string;
  className?: string;
  children: ReactNode;
};

/** One half of a pair: a caption and the pieces, rendered live as direct children of the row. */
function Example({ id, caption, className = PLAIN, children }: ExampleProps) {
  const isDo = id.startsWith("do-");
  return (
    <figure data-testid={id} className="flex min-w-0 flex-col gap-2">
      <figcaption className={`border-t-4 pt-2 font-bh-grotesk text-sm text-bh-ink ${isDo ? "border-bh-ink" : "border-bh-red"}`}>
        <strong>{isDo ? "Do" : "Don't"}:</strong> {caption}
      </figcaption>
      <div data-testid="row" className={`grow ${className}`}>
        {children}
      </div>
    </figure>
  );
}

const Pair = ({ children }: { children: ReactNode }) => <div className="grid gap-4 lg:grid-cols-2">{children}</div>;

function Rule({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <H2>{title}</H2>
      {children}
    </section>
  );
}

export function MixingLooks() {
  const { platform } = usePlatform();
  return (
    <Page title="Mixing looks" lead="Looks are chosen per component, by the import. Four rules keep a mixed page looking designed.">
      <H2>How mixing works</H2>
      <P>
        Each look has its own components, with a suffix: ButtonPlayful, ButtonSwiss, ButtonSoft. Look-agnostic pieces (layout,
        type and decoration) have no suffix and work with every look. The safest mix is one look per section, which is what Mix
        does on the home page. The rules below are for when two looks meet in the same section.
      </P>

      <Rule title="The corner rule">
        <P>
          Use one corner style per row, and judge it by the component, not by the name of the look. Swiss is square everywhere
          (only radio dots and chart marks are round). Playful buttons, chips and switches are pills, while Playful cards, tags
          and inputs are square. Soft rounds its panels by 20px and its buttons into pills, so give it its own container.
        </P>
        <Pair>
          <Example id="do-corners" caption="a square Playful tag beside square Swiss buttons.">
            <TagPlayful tone="yellow" className="self-center">New</TagPlayful>
            <ButtonSwiss>Read</ButtonSwiss>
            <ButtonSwiss variant="outline">Archive</ButtonSwiss>
          </Example>
          <Example id="dont-corners" caption="a Playful pill beside a Swiss square.">
            <ButtonPlayful>Subscribe</ButtonPlayful>
            <ButtonSwiss variant="outline">Archive</ButtonSwiss>
          </Example>
          <Example id="do-corners-soft" caption="Soft together, in its own rounded container." className={`${ROW} rounded-bh-soft bg-bh-paper`}>
            <ButtonSoft>Save</ButtonSoft>
            <ButtonSoft variant="outline">Cancel</ButtonSoft>
          </Example>
          <Example id="dont-corners-soft" caption="a Soft pill beside a Swiss square.">
            <ButtonSoft>Save</ButtonSoft>
            <ButtonSwiss variant="outline">Cancel</ButtonSwiss>
          </Example>
        </Pair>
      </Rule>

      <Rule title="Shadows">
        <P>
          Playful lifts its cards on a hard shadow; Swiss stays flat. Within one grid, pick one depth. A flat card beside a
          shadowed one reads as a mistake, not as contrast.
        </P>
        <Pair>
          <Example id="do-shadows" caption="every card in the grid has the same depth." className={`${GRID} grid-cols-2`}>
            <CardPlayful header="Print">Posters</CardPlayful>
            <CardPlayful header="Screen">Interfaces</CardPlayful>
          </Example>
          <Example id="dont-shadows" caption="a hard shadow beside a flat card." className={`${GRID} grid-cols-2`}>
            <CardPlayful header="Print">Posters</CardPlayful>
            <CardSwiss header="Screen">Interfaces</CardSwiss>
          </Example>
        </Pair>
      </Rule>

      <Rule title="One accent">
        <P>
          A Swiss block takes at most one accent: one filled action, tag or shape. Everything else stays ink on paper. A
          coloured Playful piece placed in a Swiss block spends that accent.
        </P>
        <Pair>
          <Example id="do-accent" caption="one filled action, the rest in ink.">
            <ButtonSwiss variant="color">Publish</ButtonSwiss>
            <ButtonSwiss variant="outline">Save draft</ButtonSwiss>
          </Example>
          <Example id="dont-accent" caption="two accents fighting for the same glance.">
            <TagPlayful tone="yellow" className="self-center">New</TagPlayful>
            <ButtonSwiss variant="color">Publish</ButtonSwiss>
          </Example>
        </Pair>
      </Rule>

      <Rule title="Headings">
        <P>
          Playful and Soft set headings in the display face (Outfit); Swiss sets them in the grotesk (Inter Tight). Use one
          heading face per section. When a section holds Swiss components, give your own headings the grotesk too.
        </P>
        <Pair>
          <Example id="do-type" caption="the section title matches the Swiss card." className={GRID}>
            <p className="font-bh-grotesk text-3xl tracking-[-0.03em]">Spring programme</p>
            <CardSwiss header="Workshops">Six evenings on the grid.</CardSwiss>
          </Example>
          <Example id="dont-type" caption="a display title over a grotesk card." className={GRID}>
            <p className="font-bh-display text-3xl font-extrabold uppercase">Spring programme</p>
            <CardSwiss header="Workshops">Six evenings on the grid.</CardSwiss>
          </Example>
        </Pair>
      </Rule>

      <H2>In code</H2>
      <CodeBlock code={platform === "native" ? NATIVE_EXAMPLE : EXAMPLE} label="TSX" />
    </Page>
  );
}
