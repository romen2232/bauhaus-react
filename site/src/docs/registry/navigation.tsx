import { useState, type ComponentProps, type ComponentType } from "react";
import {
  ArrowLink,
  BottomNavPlayful,
  BottomNavSoft,
  BottomNavSwiss,
  CarouselPlayful,
  CarouselSoft,
  CarouselSwiss,
  FooterPlayful,
  FooterSoft,
  FooterSwiss,
  Stepper,
  TabsPlayful,
  TabsSoft,
  TabsSwiss,
  TopBarPlayful,
  TopBarSoft,
  TopBarSwiss,
} from "bauhaus-react";
import { cap, flag, imports, nativeImports, rnImports, skins, text } from "./helpers";
import type { DocEntry } from "./types";

const SLIDE = "grid min-h-32 place-items-center bg-bh-paper font-bh-display text-2xl font-bold";

const STEPS = ["Install", "Theme", "Compose", "Ship"];

/** Colour is the step state, never a shape: blue is done, yellow is current, ink is still to come. */
function stepColor(i: number, current: number) {
  if (i < current) return { color: "blue" as const };
  if (i === current) return { color: "yellow" as const };
  return {};
}

type Page = "home" | "stats" | "plan";

/** Controlled demo: the caller owns `current` and updates it from onClick. */
function StatefulBottomNav({ C, showLabels }: { C: ComponentType<ComponentProps<typeof BottomNavSoft>>; showLabels: boolean }) {
  const [page, setPage] = useState<Page>("home");
  const item = (id: Page, label: string, icon: string) => ({
    href: `#${id}`,
    label,
    icon,
    current: page === id,
    onClick: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      setPage(id);
    },
  });
  return <C label="App sections" showLabels={showLabels} className="w-full" items={[item("home", "Home", "●"), item("stats", "Stats", "■"), item("plan", "Plan", "▲")]} />;
}

export const NAVIGATION: DocEntry[] = [
  {
    slug: "top-bar",
    title: "TopBar",
    group: "Navigation",
    purpose: "The header of a page: a brand cell, small info cells, and an action on the right.",
    principles: ["p8", "p6"],
    looks: skins(
      "TopBar",
      { playful: TopBarPlayful, swiss: TopBarSwiss, soft: TopBarSoft },
      (C, v) => (
        <C
          brand={text(v, "brand")}
          meta={flag(v, "meta") ? ["Web", "React Native"] : undefined}
          action={<a href="#" className="underline underline-offset-4">Docs</a>}
          className="w-full"
        />
      ),
      (n) => `${imports(n)}\n\n<${n} brand="bauhaus-react" meta={["Web", "React Native"]} action={<a href="/docs">Docs</a>} />`,
      (n, look) => {
        const link = `TextLink${cap(look)}`;
        return `${nativeImports(n, link)}\n\n<${n} brand="bauhaus-react" meta={["Web", "React Native"]} action={<${link} href="https://example.com/docs">Docs</${link}>} />`;
      },
    ),
    controls: [
      { prop: "brand", kind: "text", initial: "bauhaus-react" },
      { prop: "meta", kind: "boolean", initial: true },
    ],
    dos: ["Keep the brand short.", "Put one action on the right."],
    donts: ["Do not fill every cell: the grid works because of its empty space."],
    a11y: ["Renders a header landmark.", "Meta cells appear from the md breakpoint; do not hide essential links there."],
    native: {
      a11y: ["A row of cells read in order; the brand is plain text.", "Meta cells appear from a 768pt window width; do not hide essential links there."],
    },
  },
  {
    slug: "bottom-nav",
    title: "BottomNav",
    group: "Navigation",
    purpose: "An icon navigation bar fixed to the foot of a mobile screen.",
    principles: ["p2", "p10"],
    looks: skins(
      "BottomNav",
      { playful: BottomNavPlayful, swiss: BottomNavSwiss, soft: BottomNavSoft },
      (C, v) => (
        <StatefulBottomNav C={C} showLabels={flag(v, "labels")} />
      ),
      (n) => `${imports(n)}\n\nconst [page, setPage] = useState("home");\n\n<${n}\n  label="App sections"\n  showLabels\n  items={[\n    { href: "#home", label: "Home", icon: "●", current: page === "home", onClick: (e) => { e.preventDefault(); setPage("home"); } },\n    { href: "#stats", label: "Stats", icon: "■", current: page === "stats", onClick: (e) => { e.preventDefault(); setPage("stats"); } },\n  ]}\n/>`,
      // Native runs onPress, then opens href; an in-app href (the key) cannot be opened and is ignored.
      (n) => `${nativeImports(n)}\n\nconst [page, setPage] = useState("home");\n\n<${n}\n  label="App sections"\n  showLabels\n  items={[\n    { href: "home", label: "Home", icon: "●", current: page === "home", onPress: () => setPage("home") },\n    { href: "stats", label: "Stats", icon: "■", current: page === "stats", onPress: () => setPage("stats") },\n  ]}\n/>`,
    ),
    controls: [{ prop: "labels", kind: "boolean", initial: true }],
    dos: ["Limit it to three to five destinations.", "Keep current in state and update it from onClick."],
    donts: ["Do not use icons without labels unless they are universally understood."],
    a11y: ["A nav landmark named by label; the current link has aria-current=\"page\".", "With showLabels off the text stays available to screen readers."],
    native: {
      dos: ["Limit it to three to five destinations.", "Keep current in state and update it from onPress."],
      a11y: ["The bar is named by label; each item is a link named by its label, and the current one is announced as selected.", "With showLabels off the text stays available to screen readers."],
    },
  },
  {
    slug: "footer",
    title: "Footer",
    group: "Navigation",
    purpose: "The foot of a page: columns of links and a bottom line.",
    principles: ["p8", "p9"],
    looks: skins(
      "Footer",
      { playful: FooterPlayful, swiss: FooterSwiss, soft: FooterSoft },
      (C) => (
        <C
          className="w-full"
          columns={[
            <ul key="a"><li>Components</li><li>Principles</li></ul>,
            <ul key="b"><li>Docs</li><li>GitHub</li></ul>,
          ]}
          bottom="© 2026 bauhaus-react"
        />
      ),
      (n) => `${imports(n)}\n\n<${n} columns={[<ul>…</ul>, <ul>…</ul>]} bottom="© 2026" />`,
      (n) => `${nativeImports(n)}\n${rnImports("Text", "View")}\n\n<${n} columns={[<View><Text>…</Text></View>, <View><Text>…</Text></View>]} bottom="© 2026" />`,
    ),
    controls: [],
    dos: ["Group links by purpose, one column each."],
    donts: ["Do not repeat the whole header menu."],
    a11y: ["Renders a footer landmark.", "Links inside the columns are ordinary links with focus rings."],
    native: {
      a11y: ["Columns are read in order, then the bottom line.", "Below a 768pt window width the columns stack."],
    },
  },
  {
    slug: "tabs",
    title: "Tabs",
    group: "Navigation",
    purpose: "Switch between panels of related content without leaving the page.",
    principles: ["p2", "p8"],
    looks: skins(
      "Tabs",
      { playful: TabsPlayful, swiss: TabsSwiss, soft: TabsSoft },
      (C, v) => (
        <C
          label={text(v, "label")}
          items={[
            { id: "web", title: "Web", content: <p className="py-4">Components for React and Tailwind.</p> },
            { id: "native", title: "Native", content: <p className="py-4">The same looks in bauhaus-react-native.</p> },
            { id: "theme", title: "Theme", content: <p className="py-4">Colour and type tokens you can override.</p>, disabled: flag(v, "lastDisabled") },
          ]}
        />
      ),
      (n) => `${imports(n)}\n\n<${n} label="Sections" items={[{ id: "web", title: "Web", content: <p>…</p> }]} />`,
      (n) => `${nativeImports(n)}\n${rnImports("Text")}\n\n<${n} label="Sections" items={[{ id: "web", title: "Web", content: <Text>…</Text> }]} />`,
    ),
    controls: [
      { prop: "label", kind: "text", initial: "Sections" },
      { prop: "lastDisabled", kind: "boolean", initial: false },
    ],
    dos: ["Keep tab titles to one word."],
    donts: ["Do not use tabs for steps that must be done in order."],
    a11y: ["Arrow keys move between tabs; disabled tabs are skipped.", "The tab list is named by label."],
    native: {
      a11y: ["A tab list named by label; each tab is announced with its selected state.", "Tabs are pressed, not moved through with arrows; disabled tabs ignore presses."],
    },
  },
  {
    slug: "carousel",
    title: "Carousel",
    group: "Navigation",
    purpose: "A row of slides with previous and next controls and a pager.",
    principles: ["p11", "p8"],
    looks: skins(
      "Carousel",
      { playful: CarouselPlayful, swiss: CarouselSwiss, soft: CarouselSoft },
      (C, v) => (
        <C label={text(v, "label")} className="w-full">
          <div className={SLIDE}>One</div>
          <div className={SLIDE}>Two</div>
          <div className={SLIDE}>Three</div>
        </C>
      ),
      (n) => `${imports(n)}\n\n<${n} label="Highlights">\n  <div>One</div>\n  <div>Two</div>\n</${n}>`,
      (n) => `${nativeImports(n)}\n${rnImports("Text", "View")}\n\n<${n} label="Highlights">\n  <View><Text>One</Text></View>\n  <View><Text>Two</Text></View>\n</${n}>`,
    ),
    controls: [{ prop: "label", kind: "text", initial: "Highlights" }],
    dos: ["Keep slides to the same height."],
    donts: ["Do not auto-advance: let people move at their own pace."],
    a11y: ["Previous and next are buttons; the pager is announced.", "Slide changes never steal focus."],
    native: {
      a11y: ["Slides swipe as a paged scroll; previous and next are buttons.", "A button press announces \"Slide n of m\"; with the OS reduce-motion setting the slide jumps instead of scrolling."],
    },
  },
  {
    slug: "stepper",
    title: "Stepper",
    group: "Navigation",
    purpose: "Vertical numbered dots joined by a dashed line. Colour can encode the state of each step.",
    principles: ["p4", "p5"],
    agnostic: {
      exportNames: ["Stepper"],
      demo: (v) => (
        <Stepper
          current={Number(text(v, "current")) || 0}
          steps={STEPS.map((label, i) => ({ label, ...stepColor(i, Number(text(v, "current")) || 0) }))}
        />
      ),
      snippet: `${imports("Stepper")}\n\n<Stepper current={1} steps={[{ label: "Install", color: "blue" }, { label: "Theme", color: "yellow" }, { label: "Compose" }]} />`,
    },
    controls: [{ prop: "current", kind: "select", options: ["0", "1", "2", "3"], initial: "1" }],
    dos: ["Colour encodes step state, not shape: the dots are always circles. Keep one colour per state, for example blue for done and yellow for current."],
    donts: ["Do not use it for more than six steps."],
    a11y: ["An ordered list: the current step is exposed to assistive tech.", "Do not rely on colour to show which step is current."],
  },
  {
    slug: "arrow-link",
    title: "ArrowLink",
    group: "Navigation",
    purpose: "A text link with a directional arrow, in sizes up to hero.",
    principles: ["p6", "p9"],
    agnostic: {
      exportNames: ["ArrowLink"],
      demo: (v) => (
        <ArrowLink href="#" direction={text(v, "direction") as "right" | "up-right"} size={text(v, "size") as "sm" | "md" | "lg"}>
          {text(v, "label")}
        </ArrowLink>
      ),
      snippet: `${imports("ArrowLink")}\n\n<ArrowLink href="/components" direction="up-right" size="lg">See all components</ArrowLink>`,
      nativeSnippet: `${nativeImports("ArrowLink")}\n\n<ArrowLink href="https://example.com/components" direction="up-right" size="lg">See all components</ArrowLink>`,
    },
    controls: [
      { prop: "label", kind: "text", initial: "See all components" },
      { prop: "direction", kind: "select", options: ["right", "up-right"], initial: "right" },
      { prop: "size", kind: "select", options: ["sm", "md", "lg"], initial: "md" },
    ],
    dos: ["Use one per section."],
    donts: ["Do not use it for minor links."],
    a11y: ["A plain anchor: the arrow is decorative."],
    native: {
      a11y: ["A pressable with the link role: the arrow is decorative.", "It runs onPress, then opens href with Linking."],
    },
  },
];
