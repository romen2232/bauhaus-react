import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { LOOKS, LookProvider, useLook } from "../look/LookContext";
import { MixProvider } from "../look/MixContext";
import { MIXES, type Mix } from "../look/mix";
import { PlatformProvider } from "../platform/PlatformContext";
import { LandingPage } from "./LandingPage";
import { PRINCIPLES } from "./PrinciplesStrip";

const DEFAULT_MIX: Mix = ["playful", "swiss", "soft"];

function renderLanding(search = "", mix: Mix = DEFAULT_MIX) {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <MixProvider initial={mix}>
        <LookProvider>
          <PlatformProvider>
            <LandingPage />
          </PlatformProvider>
        </LookProvider>
      </MixProvider>
    </MemoryRouter>,
  );
}

function LookSwitcher() {
  const { setLook } = useLook();
  return (
    <div>
      {LOOKS.map((l) => (
        <button key={l} type="button" onClick={() => setLook(l)}>{`set ${l}`}</button>
      ))}
    </div>
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

test("sections appear in the planned order", () => {
  const { container } = renderLanding();
  const order = [
    screen.getByRole("heading", { level: 1 }),
    container.querySelector('[data-testid="mosaic-band"]'), // mosaic band
    screen.getByTestId("look-screens"),
    screen.getByRole("region", { name: "On React Native" }),
    screen.getByRole("region", { name: "Principles" }),
    screen.getByRole("region", { name: "Install in 3 steps" }),
    screen.getByRole("link", { name: "Read the docs" }),
  ];
  for (let i = 0; i < order.length - 1; i++) {
    expect(order[i]!.compareDocumentPosition(order[i + 1]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  }
});

const SCREEN_NAMES = ["Overview", "Article", "Dashboard"] as const;
const MODES = [
  { search: "", looks: DEFAULT_MIX },
  { search: "?look=playful", looks: ["playful", "playful", "playful"] },
  { search: "?look=swiss", looks: ["swiss", "swiss", "swiss"] },
  { search: "?look=soft", looks: ["soft", "soft", "soft"] },
] as const;

const SIX_MIXES = MIXES.map((mix) => ({ search: "", mix, looks: mix }));
const ALL_MODES = [...MODES.map((m) => ({ ...m, mix: DEFAULT_MIX })), ...SIX_MIXES.slice(1)];

const screens = () => within(screen.getByTestId("look-screens")).getAllByRole("region");

describe("three screens in every mode", () => {
  test.each(ALL_MODES)("renders overview, article and dashboard in order (%j)", ({ search, mix, looks }) => {
    renderLanding(search, mix);
    const regions = screens();
    expect(regions.map((r) => r.getAttribute("aria-label"))).toEqual([...SCREEN_NAMES]);
    expect(regions.map((r) => r.getAttribute("data-look"))).toEqual([...looks]);
    for (const region of regions) expect(region.parentElement).toBe(screen.getByTestId("look-screens"));
  });

  test("switching the look through the context keeps all three screens and re-skins them", async () => {
    const user = userEvent.setup();
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/"]}>
        <MixProvider initial={["soft", "playful", "swiss"]}>
          <LookProvider>
            <PlatformProvider>
              <LookSwitcher />
              <LandingPage />
            </PlatformProvider>
          </LookProvider>
        </MixProvider>
      </MemoryRouter>,
    );
    const looks = () => screens().map((r) => r.getAttribute("data-look"));
    expect(looks()).toEqual(["soft", "playful", "swiss"]);
    for (const [name, expected] of [
      ["swiss", ["swiss", "swiss", "swiss"]],
      ["soft", ["soft", "soft", "soft"]],
      ["playful", ["playful", "playful", "playful"]],
      ["mix", ["soft", "playful", "swiss"]],
    ] as const) {
      await user.click(screen.getByRole("button", { name: `set ${name}` }));
      expect(screens().map((r) => r.getAttribute("aria-label"))).toEqual([...SCREEN_NAMES]);
      expect(looks()).toEqual([...expected]);
    }
    expect(error.mock.calls.map((c) => String(c[0]).slice(0, 160))).toEqual([]);
    expect(warn.mock.calls.map((c) => String(c[0]).slice(0, 160))).toEqual([]);
    error.mockRestore();
    warn.mockRestore();
  });

  test.each(ALL_MODES)("each screen shows the same content in every look (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    const [overview, article, dashboard] = screens() as [HTMLElement, HTMLElement, HTMLElement];
    for (const text of ["Shapes that build an interface", "bauhaus-react", "Components", "Native"]) {
      expect(within(overview).getAllByText(text).length, text).toBeGreaterThan(0);
    }
    for (const text of ["The grid is a promise to the reader", "Grid systems", "Type as structure", "Colour fields"]) {
      expect(within(article).getAllByText(text).length, text).toBeGreaterThan(0);
    }
    for (const text of ["Sessions this week", "Traffic sources", "Weekly digest"]) {
      expect(within(dashboard).getAllByText(text).length, text).toBeGreaterThan(0);
    }
  });

  test.each(ALL_MODES)("overview links lead to real docs routes (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    const overview = screen.getByRole("region", { name: "Overview" });
    expect(within(overview).getByRole("link", { name: "Install" })).toHaveAttribute("href", "/docs/getting-started/install");
    expect(within(overview).getByRole("link", { name: /Components/ })).toHaveAttribute("href", "/docs/components/button");
    expect(within(overview).getByRole("link", { name: /Native/ })).toHaveAttribute("href", "/docs/getting-started/install");
  });

  test.each(ALL_MODES)("no screen has a dead link (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    for (const link of within(screen.getByTestId("look-screens")).getAllByRole("link")) {
      expect(link.getAttribute("href"), link.textContent ?? "").toMatch(/^(\/docs\/|#(home|stats|plan)$)/);
    }
  });

  test.each(["playful", "swiss", "soft"])("the app-sections nav switches the visible section (%s)", async (look) => {
    renderLanding(`?look=${look}`);
    const dashboard = screen.getByRole("region", { name: "Dashboard" });
    const nav = within(dashboard).getByRole("navigation", { name: "App sections" });
    expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    expect(within(dashboard).getByText("Settings")).toBeInTheDocument();
    await userEvent.click(within(nav).getByRole("link", { name: "Stats" }));
    expect(within(nav).getByRole("link", { name: "Stats" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    expect(within(dashboard).queryByText("Settings")).not.toBeInTheDocument();
    await userEvent.click(within(nav).getByRole("link", { name: "Plan" }));
    expect(within(dashboard).getByText("Settings")).toBeInTheDocument();
    expect(within(dashboard).queryByText("Sources")).not.toBeInTheDocument();
  });

  test.each(ALL_MODES)("headings and control names are unique and in order (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    const root = screen.getByTestId("look-screens");
    const levels = within(root).getAllByRole("heading").map((h) => Number(h.tagName[1]));
    expect(Math.min(...levels)).toBeGreaterThanOrEqual(2);
    for (let i = 1; i < levels.length; i++) expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1);
    const names = [...within(root).queryAllByRole("button"), ...within(root).queryAllByRole("navigation")].map(
      (el) => el.getAttribute("aria-label") ?? el.textContent,
    );
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("screens follow the corner rule", () => {
  test.each(ALL_MODES)("soft screens are rounded and isolated, the others have no soft radius (%j)", ({ search, mix, looks }) => {
    renderLanding(search, mix);
    screens().forEach((region, i) => {
      if (looks[i] === "soft") {
        expect(region.className).toContain("rounded-bh-soft");
        expect(region.className).toMatch(/\bmx-/);
        expect(region.querySelector('[class*="rounded-none"], [class*="border-bh-ink"], [class*="shadow-bh-hard"]')).toBeNull();
      } else {
        expect(region.className).not.toMatch(/rounded-(?!none)/);
        expect(region.querySelector('[class*="bh-soft"]')).toBeNull();
        expect(region.querySelector('[class*="rounded-bh"]')).toBeNull();
      }
    });
  });
});

test.each(["", "?look=playful", "?look=swiss", "?look=soft"])("ends with a contact email link and no form (%s)", (search) => {
  const { container } = renderLanding(search);
  const contact = screen.getByRole("link", { name: "romenmedbel@gmail.com" });
  expect(contact).toHaveAttribute("href", "mailto:romenmedbel@gmail.com");
  const docs = screen.getByRole("link", { name: "Read the docs" });
  expect(docs.compareDocumentPosition(contact) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(container.querySelector("form, textarea")).toBeNull();
  expect(screen.queryByRole("button", { name: "Contact" })).toBeNull();
});

test("principles strip links to all eleven principles", () => {
  renderLanding();
  const strip = screen.getByRole("region", { name: "Principles" });
  const links = within(strip).getAllByRole("link");
  expect(links).toHaveLength(11);
  expect(links[0]).toHaveAttribute("href", "/docs/principles#p1");
  expect(links[10]).toHaveAttribute("href", "/docs/principles#p11");
  expect(PRINCIPLES.map((p) => p.id)).toEqual(Array.from({ length: 11 }, (_, i) => `p${i + 1}`));
});

describe("install steps", () => {
  const install = () => screen.getByRole("region", { name: "Install in 3 steps" });
  const lists = () => within(install()).getAllByRole("list");

  test("show three steps for each package", () => {
    renderLanding();
    expect(lists().map((l) => l.getAttribute("aria-label"))).toEqual(["bauhaus-react", "bauhaus-react-native"]);
    const [web, native] = lists().map((l) => l.textContent ?? "");
    expect(web).toContain("pnpm add bauhaus-react");
    expect(web).toContain('@import "bauhaus-react/theme.css";');
    expect(web).toContain('import { ButtonPlayful } from "bauhaus-react"');
    expect(native).toContain("npm install bauhaus-react-native");
    expect(native).toContain("npx expo install react-native-svg react-native-reanimated react-native-worklets expo-font");
    expect(native).toContain('import { useFonts } from "expo-font";');
    expect(native).toContain('import { ButtonPlayful } from "bauhaus-react-native"');
    for (const list of lists()) expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(within(install()).getAllByRole("button", { name: /copy/i })).toHaveLength(6);
  });

  test("lead with the package the docs are set to", () => {
    renderLanding("?platform=native");
    expect(lists().map((l) => l.getAttribute("aria-label"))).toEqual(["bauhaus-react-native", "bauhaus-react"]);
  });
});

const WARNING_CASES = [
  ...MIXES.map((mix) => ({ search: "", mix })),
  ...["?look=playful", "?look=swiss", "?look=soft"].map((search) => ({ search, mix: DEFAULT_MIX })),
];

test.each(WARNING_CASES)("renders without React warnings (%j)", ({ search, mix }) => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  renderLanding(search, mix);
  expect(error.mock.calls.map((c) => String(c[0]).slice(0, 160))).toEqual([]);
  expect(warn.mock.calls.map((c) => String(c[0]).slice(0, 160))).toEqual([]);
  error.mockRestore();
  warn.mockRestore();
});

describe("separation holds for every order", () => {
  test.each(ALL_MODES)("one rule between sharp screens, even gutters around soft ones (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    const regions = screens();
    regions.forEach((region, i) => {
      const soft = region.getAttribute("data-look") === "soft";
      if (soft) {
        // Margins do not collapse in a flex column: a soft screen right after another keeps one gutter.
        expect(region.className.includes("[[data-look=soft]+&]:mt-0"), `screen ${i}`).toBe(true);
      } else {
        expect(region.className).toMatch(/\bborder-b(-2)?\b/);
        // The principles strip draws the rule under the last sharp screen.
        expect(region.className.includes("last:border-b-0"), `screen ${i}`).toBe(true);
      }
    });
  });
});

const tokens = (el: Element | null) => new Set((el?.className ?? "").split(/\s+/));
const cardOf = (region: HTMLElement, text: string) => within(region).getAllByText(text)[0]!.closest("article");

// Charts are drawn for light grounds: each look names its ground explicitly, as a class token.
const CHART_GROUND = { playful: "bg-bh-paper", swiss: "bg-bh-paper-white", soft: "bg-bh-paper" } as const;

describe.each(["playful", "swiss", "soft"] as const)("dashboard grounds in %s", (look) => {
  test("charts sit on the look's explicit light ground, never charcoal or ink", () => {
    renderLanding(`?look=${look}`);
    const dashboard = screen.getByRole("region", { name: "Dashboard" });
    for (const title of ["Sessions this week", "Traffic sources"]) {
      const card = tokens(cardOf(dashboard, title));
      expect(card.has(CHART_GROUND[look]), title).toBe(true);
      expect(card.has("bg-bh-charcoal"), title).toBe(false);
      expect(card.has("bg-bh-ink"), title).toBe(false);
    }
  });
});

test("soft Schedule and Settings cards keep their controls on CardSoft's paper body, with ink text and the default ink focus ring", () => {
  renderLanding("?look=soft");
  const dashboard = screen.getByRole("region", { name: "Dashboard" });
  for (const header of ["Schedule", "Settings"]) {
    const card = tokens(cardOf(dashboard, header));
    expect(card.has("bg-bh-paper"), header).toBe(true);
    expect(card.has("text-bh-ink"), header).toBe(true);
    expect(card.has("[&_:focus-visible]:outline-bh-paper"), header).toBe(false);
  }
});

describe("overview art", () => {
  test("soft art is exactly five circles in the sand and charcoal family", () => {
    renderLanding("?look=soft");
    const art = screen.getByRole("region", { name: "Overview" }).querySelector('[data-testid="overview-art"]')!;
    expect(art.children).toHaveLength(5);
    for (const cell of art.children) {
      expect(cell.className).toContain("rounded-full");
      expect(cell.className).toContain("aspect-square");
      expect(cell.className).not.toMatch(/bh-(red|blue|yellow)/);
    }
  });

  test("soft overview and article use neutral tones, not the primaries", () => {
    renderLanding("?look=soft");
    for (const name of ["Overview", "Article"]) {
      const region = screen.getByRole("region", { name });
      expect(region.innerHTML, name).not.toMatch(/bg-bh-(red|blue|yellow)/);
    }
  });
});

test("swiss dashboard rows share one column split", () => {
  renderLanding("?look=swiss");
  const dashboard = screen.getByRole("region", { name: "Dashboard" });
  const span = (header: string) => [...tokens(cardOf(dashboard, header))].find((t) => t.startsWith("lg:col-span-"));
  expect(span("Activity")).toBeDefined();
  expect(span("Activity")).toBe(span("Schedule"));
  expect(span("Sources")).toBe(span("Settings"));
});

test("swiss article text is ink, not charcoal", () => {
  renderLanding("?look=swiss");
  expect(screen.getByRole("region", { name: "Article" }).innerHTML).not.toContain("text-bh-charcoal");
});

describe("edges between the screens and their neighbours", () => {
  test.each([
    { search: "", mix: ["playful", "swiss", "soft"] as Mix },
    { search: "", mix: ["swiss", "soft", "playful"] as Mix },
    { search: "?look=playful", mix: DEFAULT_MIX },
    { search: "?look=swiss", mix: DEFAULT_MIX },
  ])("the mosaic keeps its bottom rule above a sharp first screen (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    expect(screens()[0]!.getAttribute("data-look")).not.toBe("soft");
    expect(screen.getByTestId("mosaic-band").querySelector(".grid")!.className).toContain("border-y-2");
  });

  test.each(ALL_MODES)("the principles strip keeps its top rule (%j)", ({ search, mix }) => {
    renderLanding(search, mix);
    const strip = tokens(screen.getByRole("region", { name: "Principles" }));
    expect(strip.has("border-t")).toBe(true);
    expect(strip.has("border-bh-ink")).toBe(true);
  });

  test("only single Soft drops the first screen's top gutter (the soft mosaic already has one)", () => {
    const first = (search: string, mix: Mix) => {
      const { unmount } = renderLanding(search, mix);
      const classes = screen.getByTestId("look-screens").className;
      unmount();
      return classes;
    };
    expect(first("?look=soft", DEFAULT_MIX)).toContain("[&>:first-child]:mt-0");
    expect(first("", ["soft", "swiss", "playful"])).not.toContain("[&>:first-child]:mt-0");
    expect(first("?look=playful", DEFAULT_MIX)).not.toContain("[&>:first-child]:mt-0");
  });
});

describe("soft view follows the soft corner rule", () => {
  const rounded = (el: Element | null) => expect(el?.className).toContain("rounded-bh-soft");
  const sharp = (el: Element | null) => expect(el?.className).not.toMatch(/rounded-(?!none)/);

  test("mosaic band sits in a rounded container with side gutters and no full-bleed rules", () => {
    renderLanding("?look=soft");
    const band = screen.getByTestId("mosaic-band");
    rounded(band);
    expect(band.className).toContain("overflow-hidden");
    expect(band.className).toMatch(/\bmx-/);
    expect(band.className).not.toContain("border-y");
    expect(band.querySelector(".grid")?.className).not.toContain("border-y");
  });

  test("principles strip, install code blocks and the call to action are rounded", () => {
    renderLanding("?look=soft");
    rounded(screen.getByTestId("principles-grid"));
    for (const pre of screen.getByRole("region", { name: "Install in 3 steps" }).querySelectorAll("pre")) rounded(pre);
    rounded(screen.getByTestId("cta"));
  });

  test.each(["", "?look=playful", "?look=swiss"])("stays sharp in %s", (search) => {
    renderLanding(search);
    const band = screen.getByTestId("mosaic-band");
    sharp(band);
    expect(band.querySelector(".grid")?.className).toContain("border-y-2");
    sharp(screen.getByTestId("principles-grid"));
    for (const pre of screen.getByRole("region", { name: "Install in 3 steps" }).querySelectorAll("pre")) sharp(pre);
    sharp(screen.getByTestId("cta"));
  });
});
