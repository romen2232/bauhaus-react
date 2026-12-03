import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import type { FillColor, SoftTone } from "../lib/palette.js";
import { classTree } from "../test/class-snapshot.js";
import { BottomNavPlayful } from "./playful/BottomNavPlayful/BottomNavPlayful.js";
import { CardPlayful } from "./playful/CardPlayful/CardPlayful.js";
import { ChipPlayful } from "./playful/ChipPlayful/ChipPlayful.js";
import { FooterPlayful } from "./playful/FooterPlayful/FooterPlayful.js";
import { IconButtonPlayful } from "./playful/IconButtonPlayful/IconButtonPlayful.js";
import { ProjectCardPlayful } from "./playful/ProjectCardPlayful/ProjectCardPlayful.js";
import { StackCardPlayful } from "./playful/StackCardPlayful/StackCardPlayful.js";
import { TagPlayful } from "./playful/TagPlayful/TagPlayful.js";
import { TextLinkPlayful } from "./playful/TextLinkPlayful/TextLinkPlayful.js";
import { TopBarPlayful } from "./playful/TopBarPlayful/TopBarPlayful.js";
import { ArrowLink } from "./primitives/ArrowLink/ArrowLink.js";
import { Avatar } from "./primitives/Avatar/Avatar.js";
import { BigNumber } from "./primitives/BigNumber/BigNumber.js";
import { Container } from "./primitives/Container/Container.js";
import { DisplayHeading } from "./primitives/DisplayHeading/DisplayHeading.js";
import { Grid } from "./primitives/Grid/Grid.js";
import { HighlightText } from "./primitives/HighlightText/HighlightText.js";
import { IndexCounter } from "./primitives/IndexCounter/IndexCounter.js";
import { MediaBlock } from "./primitives/MediaBlock/MediaBlock.js";
import { NumberStepper } from "./primitives/NumberStepper/NumberStepper.js";
import { ProgressRule } from "./primitives/ProgressRule/ProgressRule.js";
import { QuoteBlock } from "./primitives/QuoteBlock/QuoteBlock.js";
import { RuledList } from "./primitives/RuledList/RuledList.js";
import { SectionLabel } from "./primitives/SectionLabel/SectionLabel.js";
import { StatColumns } from "./primitives/StatColumns/StatColumns.js";
import { Stepper } from "./primitives/Stepper/Stepper.js";
import { Timeline } from "./primitives/Timeline/Timeline.js";
import { Wordmark } from "./primitives/Wordmark/Wordmark.js";
import { BottomNavSoft } from "./soft/BottomNavSoft/BottomNavSoft.js";
import { CardSoft } from "./soft/CardSoft/CardSoft.js";
import { ChipSoft } from "./soft/ChipSoft/ChipSoft.js";
import { FooterSoft } from "./soft/FooterSoft/FooterSoft.js";
import { IconButtonSoft } from "./soft/IconButtonSoft/IconButtonSoft.js";
import { ProjectCardSoft } from "./soft/ProjectCardSoft/ProjectCardSoft.js";
import { StackCardSoft } from "./soft/StackCardSoft/StackCardSoft.js";
import { TagSoft } from "./soft/TagSoft/TagSoft.js";
import { TextLinkSoft } from "./soft/TextLinkSoft/TextLinkSoft.js";
import { TopBarSoft } from "./soft/TopBarSoft/TopBarSoft.js";
import { BottomNavSwiss } from "./swiss/BottomNavSwiss/BottomNavSwiss.js";
import { CardSwiss } from "./swiss/CardSwiss/CardSwiss.js";
import { ChipSwiss } from "./swiss/ChipSwiss/ChipSwiss.js";
import { FooterSwiss } from "./swiss/FooterSwiss/FooterSwiss.js";
import { IconButtonSwiss } from "./swiss/IconButtonSwiss/IconButtonSwiss.js";
import { ProjectCardSwiss } from "./swiss/ProjectCardSwiss/ProjectCardSwiss.js";
import { StackCardSwiss } from "./swiss/StackCardSwiss/StackCardSwiss.js";
import { TagSwiss } from "./swiss/TagSwiss/TagSwiss.js";
import { TextLinkSwiss } from "./swiss/TextLinkSwiss/TextLinkSwiss.js";
import { TopBarSwiss } from "./swiss/TopBarSwiss/TopBarSwiss.js";

// Safety net for the 0.8 recipe refactor: every element's class set must not change.
// Every case snapshots the whole tree, one line per element, not only the root.
const FILLS: FillColor[] = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"];
const TONES: SoftTone[] = ["red", "yellow", "blue", "neutral"];
const LOOKS = ["Playful", "Soft", "Swiss"] as const;
type Look = (typeof LOOKS)[number];

type Case = [string, ReactElement];
const run = (title: string, cases: Case[]) =>
  describe(`web ${title} class output (characterization)`, () => {
    it.each(cases)("%s", (_name, ui) => {
      const { container } = render(ui);
      expect(classTree(container)).toMatchSnapshot();
    });
  });

const bool = [false, true];
const on = (v: boolean) => (v ? "with" : "without");

// --- IconButton
{
  const cases: Case[] = [];
  const C = { Playful: IconButtonPlayful, Soft: IconButtonSoft, Swiss: IconButtonSwiss };
  for (const look of LOOKS)
    for (const variant of ["solid", "outline"] as const)
      for (const size of ["sm", "md", "lg"] as const)
        for (const link of bool) {
          const Comp = C[look] as typeof IconButtonSoft;
          const extra = link ? { href: "/x" } : {};
          cases.push([
            `IconButton${look} ${variant}/${size}/${link ? "link" : "button"}`,
            <Comp variant={variant} size={size} aria-label="Next" {...extra}>
              →
            </Comp>,
          ]);
        }
  run("IconButton", cases);
}

// --- Tag
{
  const cases: Case[] = [];
  for (const color of FILLS) cases.push([`TagPlayful ${color}`, <TagPlayful color={color}>New</TagPlayful>]);
  for (const tone of TONES) cases.push([`TagSoft ${tone}`, <TagSoft tone={tone}>New</TagSoft>]);
  cases.push(["TagSwiss default", <TagSwiss>New</TagSwiss>]);
  run("Tag", cases);
}

// --- Chip
{
  const cases: Case[] = [];
  const C = { Playful: ChipPlayful, Soft: ChipSoft, Swiss: ChipSwiss };
  for (const look of LOOKS)
    for (const icon of bool) {
      const Comp = C[look];
      cases.push([
        `Chip${look} ${on(icon)} icon`,
        <Comp icon={icon ? <svg /> : undefined}>Double Room</Comp>,
      ]);
    }
  run("Chip", cases);
}

// --- TextLink
{
  const cases: Case[] = [];
  const C = { Playful: TextLinkPlayful, Soft: TextLinkSoft, Swiss: TextLinkSwiss };
  for (const look of LOOKS)
    for (const arrow of [undefined, "right", "up-right", "down"] as const) {
      const Comp = C[look];
      cases.push([
        `TextLink${look} arrow=${arrow ?? "undefined"}`,
        <Comp href="/x" arrow={arrow}>
          Read more
        </Comp>,
      ]);
    }
  run("TextLink", cases);
}

// --- Card
{
  const cases: Case[] = [];
  const C = { Playful: CardPlayful, Soft: CardSoft, Swiss: CardSwiss };
  for (const look of LOOKS)
    for (const header of bool)
      for (const footer of bool)
        for (const href of bool) {
          const Comp = C[look];
          const extra = href ? { href: "/x" } : {};
          cases.push([
            `Card${look} ${on(header)} header/${on(footer)} footer/${href ? "link" : "article"}`,
            <Comp header={header ? <h3>Title</h3> : undefined} footer={footer ? "Foot" : undefined} {...extra}>
              Body
            </Comp>,
          ]);
        }
  run("Card", cases);
}

// --- ProjectCard
{
  const cases: Case[] = [];
  const media = <span>Art</span>;
  const combos = bool.flatMap((t) => bool.flatMap((m) => bool.map((d) => [t, m, d] as const)));
  const label = (t: boolean, m: boolean, d: boolean) => `${t ? "tag" : "-"}/${m ? "media" : "-"}/${d ? "desc" : "-"}`;
  for (const color of FILLS)
    for (const [t, m, d] of [combos[0]!, combos[7]!])
      cases.push([
        `ProjectCardPlayful ${color}/${label(t, m, d)}`,
        <ProjectCardPlayful
          href="/p"
          color={color}
          initial="T"
          title="Lorem"
          tag={t ? { label: "New" } : undefined}
          media={m ? media : undefined}
          description={d ? "Ipsum" : undefined}
        />,
      ]);
  for (const tone of TONES)
    for (const [t, m, d] of [combos[0]!, combos[7]!])
      cases.push([
        `ProjectCardSoft ${tone}/${label(t, m, d)}`,
        <ProjectCardSoft
          href="/p"
          tone={tone}
          initial="T"
          title="Lorem"
          tag={t ? { label: "New" } : undefined}
          media={m ? media : undefined}
          description={d ? "Ipsum" : undefined}
        />,
      ]);
  for (const [t, m, d] of combos) {
    cases.push([
      `ProjectCardPlayful default/${label(t, m, d)}`,
      <ProjectCardPlayful
        href="/p"
        initial="T"
        title="Lorem"
        tag={t ? { label: "New" } : undefined}
        media={m ? media : undefined}
        description={d ? "Ipsum" : undefined}
      />,
    ]);
    cases.push([
      `ProjectCardSoft default/${label(t, m, d)}`,
      <ProjectCardSoft
        href="/p"
        initial="T"
        title="Lorem"
        tag={t ? { label: "New" } : undefined}
        media={m ? media : undefined}
        description={d ? "Ipsum" : undefined}
      />,
    ]);
    cases.push([
      `ProjectCardSwiss ${label(t, m, d)}`,
      <ProjectCardSwiss
        href="/p"
        initial="T"
        title="Lorem"
        tag={t ? { label: "New" } : undefined}
        media={m ? media : undefined}
        description={d ? "Ipsum" : undefined}
      />,
    ]);
  }
  for (const level of [2, 3] as const) {
    cases.push([`ProjectCardPlayful headingLevel=${level}`, <ProjectCardPlayful href="/p" initial="T" title="Lorem" headingLevel={level} />]);
    cases.push([`ProjectCardSoft headingLevel=${level}`, <ProjectCardSoft href="/p" initial="T" title="Lorem" headingLevel={level} />]);
    cases.push([`ProjectCardSwiss headingLevel=${level}`, <ProjectCardSwiss href="/p" initial="T" title="Lorem" headingLevel={level} />]);
  }
  run("ProjectCard", cases);
}

// --- StackCard
{
  const cases: Case[] = [];
  const action = <button type="button">+</button>;
  for (const color of FILLS)
    for (const a of bool)
      cases.push([
        `StackCardPlayful ${color}/${on(a)} action`,
        <StackCardPlayful color={color} action={a ? action : undefined}>
          Room
        </StackCardPlayful>,
      ]);
  for (const tone of TONES)
    for (const a of bool)
      cases.push([
        `StackCardSoft ${tone}/${on(a)} action`,
        <StackCardSoft tone={tone} action={a ? action : undefined}>
          Room
        </StackCardSoft>,
      ]);
  for (const a of bool)
    cases.push([`StackCardSwiss ${on(a)} action`, <StackCardSwiss action={a ? action : undefined}>Room</StackCardSwiss>]);
  run("StackCard", cases);
}

// --- TopBar
{
  const cases: Case[] = [];
  const C = { Playful: TopBarPlayful, Soft: TopBarSoft, Swiss: TopBarSwiss };
  for (const look of LOOKS)
    for (const meta of bool)
      for (const action of bool) {
        const Comp = C[look];
        cases.push([
          `TopBar${look} ${on(meta)} meta/${on(action)} action`,
          <Comp
            brand="Brand"
            meta={meta ? ["One", "Two"] : undefined}
            action={action ? <button type="button">Menu</button> : undefined}
          />,
        ]);
      }
  run("TopBar", cases);
}

// --- Footer
{
  const cases: Case[] = [];
  const C = { Playful: FooterPlayful, Soft: FooterSoft, Swiss: FooterSwiss };
  for (const look of LOOKS)
    for (const count of [1, 3, 6, 8])
      for (const bottom of bool) {
        const Comp = C[look];
        const columns = Array.from({ length: count }, (_, i) => `Col ${i + 1}`);
        cases.push([`Footer${look} ${count} columns/${on(bottom)} bottom`, <Comp columns={columns} bottom={bottom ? "Fine print" : undefined} />]);
      }
  run("Footer", cases);
}

// --- BottomNav
{
  const cases: Case[] = [];
  const C = { Playful: BottomNavPlayful, Soft: BottomNavSoft, Swiss: BottomNavSwiss };
  const items = [
    { href: "/", label: "Home", icon: "H" },
    { href: "/s", label: "Search", icon: "S", current: true },
    { href: "/p", label: "Profile", icon: "P" },
  ];
  for (const look of LOOKS)
    for (const showLabels of bool) {
      const Comp = C[look];
      cases.push([`BottomNav${look} showLabels=${showLabels}`, <Comp label="Main" items={items} showLabels={showLabels} />]);
    }
  run("BottomNav", cases);
}

// --- Primitives (look-agnostic)
{
  const cases: Case[] = [];
  const add = (name: string, ui: ReactElement) => cases.push([name, ui]);

  for (const direction of ["right", "up-right"] as const)
    for (const size of ["sm", "md", "lg", "hero"] as const)
      add(
        `ArrowLink ${direction}/${size}`,
        <ArrowLink href="/x" direction={direction} size={size}>
          Go
        </ArrowLink>,
      );

  for (const rings of [0, 1, 2, 3] as const)
    for (const size of ["sm", "md", "lg"] as const)
      add(`Avatar rings=${rings}/${size}`, <Avatar src="/a.png" alt="Ada" rings={rings} size={size} />);

  for (const color of ["ink", "red", "blue"] as const)
    add(`BigNumber ${color}`, <BigNumber value="42" color={color} />);
  add("BigNumber with label and caption", <BigNumber value="42" label="Students" caption="Since 1919" />);

  for (const as of ["div", "section", "main", "header", "footer"] as const) add(`Container as=${as}`, <Container as={as}>x</Container>);

  for (const as of ["h1", "h2", "h3"] as const)
    for (const size of ["xl", "2xl", "3xl", "4xl"] as const)
      add(
        `DisplayHeading ${as}/${size}`,
        <DisplayHeading as={as} size={size}>
          Form
        </DisplayHeading>,
      );
  add("DisplayHeading echo", <DisplayHeading echo>Form</DisplayHeading>);

  for (const cols of [1, 2, 3, 4, 5, 6, 12] as const)
    add(
      `Grid cols=${cols}`,
      <Grid cols={cols}>
        <div>a</div>
      </Grid>,
    );
  for (const gap of ["none", "sm", "md", "lg"] as const)
    add(
      `Grid gap=${gap}`,
      <Grid gap={gap}>
        <div>a</div>
      </Grid>,
    );
  add(
    "Grid ruled",
    <Grid ruled>
      <div>a</div>
    </Grid>,
  );

  add(
    "HighlightText with Mark",
    <HighlightText>
      Plain <HighlightText.Mark>marked</HighlightText.Mark>
    </HighlightText>,
  );

  add("IndexCounter current only", <IndexCounter current={1} />);
  add("IndexCounter current/total", <IndexCounter current={1} total={5} />);
  add("IndexCounter pad=3", <IndexCounter current={1} total={5} pad={3} />);

  for (const color of FILLS) add(`MediaBlock ${color}`, <MediaBlock src="/m.png" alt="Art" color={color} />);

  for (const ahead of [1, 2] as const)
    for (const pad of [1, 2] as const) add(`NumberStepper ahead=${ahead}/pad=${pad}`, <NumberStepper value={3} ahead={ahead} pad={pad} />);

  for (const color of FILLS) add(`ProgressRule ${color}`, <ProgressRule value={0.5} color={color} />);
  add("ProgressRule with label", <ProgressRule value={0.5} label="Progress" />);
  add("ProgressRule without label", <ProgressRule value={0.5} />);

  add("QuoteBlock with cite", <QuoteBlock cite="Gropius">Form follows function</QuoteBlock>);
  add("QuoteBlock without cite", <QuoteBlock>Form follows function</QuoteBlock>);

  add(
    "RuledList offsets 0-3",
    <RuledList
      items={[
        { content: "a", offset: 0 },
        { content: "b", offset: 1 },
        { content: "c", offset: 2 },
        { content: "d", offset: 3 },
        { content: "e" },
      ]}
    />,
  );

  add("SectionLabel with children", <SectionLabel marker="P">Projects</SectionLabel>);
  add("SectionLabel marker only", <SectionLabel marker="P" />);

  for (const count of [0, 1, 2, 3, 4, 5]) {
    const items = Array.from({ length: count }, (_, i) => ({
      label: `L${i}`,
      value: `${i}`,
      title: i === 0 ? "Title" : undefined,
      list: i === 0 ? ["one", "two"] : undefined,
    }));
    add(`StatColumns ${count} items`, <StatColumns items={items} />);
  }

  add(
    "Stepper colors and current",
    <Stepper
      current={1}
      steps={[{ label: "One", color: "blue" }, { label: "Two", color: "red" }, { label: "Three" }]}
    />,
  );
  for (const color of FILLS) add(`Stepper step color=${color}`, <Stepper current={0} steps={[{ label: "One", color }]} />);

  add(
    "Timeline",
    <Timeline
      items={[
        { year: "1919", content: "Founded" },
        { year: "1925", content: "Dessau" },
      ]}
    />,
  );

  for (const as of ["h1", "p"] as const) add(`Wordmark as=${as}`, <Wordmark as={as}>Bauhaus</Wordmark>);

  run("primitive", cases);
}
