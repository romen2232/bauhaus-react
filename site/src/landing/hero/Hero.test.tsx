import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { mockMatchMedia } from "../../../vitest.setup";
import { LookProvider } from "../../look/LookContext";
import { PlatformProvider } from "../../platform/PlatformContext";
import { fakeNpm, type FakePackage } from "../../test/fakeNpm";
import { Hero } from "./Hero";
import { heroLook } from "./heroKit";

const REDUCED = "(prefers-reduced-motion: reduce)";

function renderHero(search = "") {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <LookProvider>
        <PlatformProvider>
          <Hero />
        </PlatformProvider>
      </LookProvider>
    </MemoryRouter>,
  );
}

const app = () => screen.getByTestId("hero-app");
const tryIt = () => screen.getByRole("button", { name: "Try it" });

beforeEach(() => {
  window.localStorage.clear();
});

test("heroLook maps mix to playful and keeps single looks", () => {
  expect(heroLook("mix")).toBe("playful");
  expect(heroLook("swiss")).toBe("swiss");
  expect(heroLook("soft")).toBe("soft");
});

test("renders the headline", () => {
  renderHero();
  expect(screen.getByRole("heading", { level: 1, name: "One idea. Three looks." })).toBeInTheDocument();
});

test("mini-app follows the look", () => {
  renderHero("?look=soft");
  expect(app()).toHaveAttribute("data-look", "soft");
  expect(app().querySelector(".rounded-bh-soft")).not.toBeNull();
});

test("mix renders the mini-app in the playful look", () => {
  renderHero();
  expect(app()).toHaveAttribute("data-look", "playful");
  expect(app().querySelector(".rounded-bh-soft")).toBeNull();
});

test("skips the wipe under reduced motion", async () => {
  mockMatchMedia({ [REDUCED]: true });
  renderHero("?look=playful");
  await userEvent.click(tryIt());
  expect(screen.queryByTestId("shape-wipe")).toBeNull();
  expect(app()).toHaveAttribute("data-look", "swiss");
});

test("wipes with motion, then shows the new look", async () => {
  renderHero("?look=playful");
  await userEvent.click(tryIt());
  const wipe = screen.getByTestId("shape-wipe");
  expect(app()).toHaveAttribute("data-look", "playful");
  fireEvent.animationEnd(wipe);
  expect(screen.queryByTestId("shape-wipe")).toBeNull();
  expect(app()).toHaveAttribute("data-look", "swiss");
});

test("try it cycles the three visible looks", async () => {
  mockMatchMedia({ [REDUCED]: true });
  renderHero("?look=playful");
  const seen: (string | null)[] = [];
  for (let i = 0; i < 3; i++) {
    await userEvent.click(tryIt());
    seen.push(app().getAttribute("data-look"));
  }
  expect(seen).toEqual(["swiss", "soft", "playful"]);
});

test("shows the install command and copies it", async () => {
  const user = userEvent.setup();
  renderHero();
  expect(screen.getByText("pnpm add bauhaus-react")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /copy/i }));
  expect(await navigator.clipboard.readText()).toBe("pnpm add bauhaus-react");
});

test("shows the native install command when the docs are on bauhaus-react-native", async () => {
  const user = userEvent.setup();
  renderHero("?platform=native");
  expect(screen.getByText("npm install bauhaus-react-native")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /copy/i }));
  expect(await navigator.clipboard.readText()).toBe("npm install bauhaus-react-native");
});

test("introduces both packages", () => {
  renderHero();
  expect(screen.getByText(/Bauhaus components for React on the web and React Native/)).toBeInTheDocument();
});

const totals = () => screen.getAllByRole("term").map((term) => [term.textContent, term.nextElementSibling?.textContent]);

describe("npm downloads", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  function serve(packages: Record<string, FakePackage>) {
    const npm = fakeNpm(packages);
    vi.stubGlobal("fetch", npm.fetch);
    return npm;
  }
  const published = () => serve({ "bauhaus-react": { perDay: 4115 }, "bauhaus-react-native": { perDay: 0 } });

  const chartSlot = () => screen.getByTestId("hero-downloads-chart");
  const chart = () => screen.findByRole("figure", { name: /Downloads per day/ });
  const cells = (figure: HTMLElement) =>
    within(figure)
      .getAllByRole("row")
      .map((row) => Array.from(row.children, (cell) => cell.textContent));

  test("shows a placeholder in each total and reserves the chart's space while loading", () => {
    renderHero();
    expect(totals()).toEqual([
      ["bauhaus-react", "\u2026Loading"],
      ["bauhaus-react-native", "\u2026Loading"],
    ]);
    expect(screen.getByText("Total npm downloads")).toBeInTheDocument();
    expect(chartSlot()).toHaveClass("min-h-60");
    expect(screen.queryByRole("figure")).toBeNull();
  });

  test.each(["playful", "swiss", "soft"])("%s hero shows the total of each package and their history", async (look) => {
    published();
    renderHero(`?look=${look}`);
    const figure = await chart();
    expect(totals()).toEqual([
      ["bauhaus-react", "12,345"],
      ["bauhaus-react-native", "0"],
    ]);
    expect(chartSlot()).toContainElement(figure);
    expect(chartSlot()).toHaveClass("min-h-60");
    expect(cells(figure)).toEqual([
      ["Label", "bauhaus-react", "bauhaus-react-native"],
      ["Dec 1", "4,115", "0"],
      ["Dec 2", "4,115", "0"],
      ["Dec 3", "4,115", "0"],
    ]);
  });

  test.each([
    ["playful", { paths: 4, grid: false }],
    ["swiss", { paths: 2, grid: true }],
    ["soft", { paths: 2, grid: false }],
  ])("%s hero draws the chart with that look's line chart", async (look, expected) => {
    published();
    renderHero(`?look=${look}`);
    const figure = await chart();
    expect(figure.querySelectorAll("[data-chart-line]")).toHaveLength(expected.paths);
    expect(figure.querySelector("[data-chart-grid]") !== null).toBe(expected.grid);
  });

  test.each(["playful", "swiss", "soft"])("%s chart tells the packages apart by dash pattern, not only colour", async (look) => {
    published();
    renderHero(`?look=${look}`);
    const keys = (await chart()).querySelectorAll("[data-chart-legend]");
    expect(Array.from(keys, (key) => key.textContent)).toEqual(["bauhaus-react", "bauhaus-react-native"]);
    const dashed = Array.from(keys, (key) => key.querySelector("line:last-of-type")!.getAttribute("class")!.includes("dasharray"));
    expect(dashed).toEqual([false, true]);
  });

  test("the playful dashed line is yellow, so its gaps stand out against the ink casing", async () => {
    published();
    renderHero("?look=playful");
    const keys = (await chart()).querySelectorAll("[data-chart-legend] line:last-of-type");
    expect(keys[0]!.getAttribute("class")).toContain("stroke-bh-red");
    expect(keys[1]!.getAttribute("class")).toContain("stroke-bh-yellow");
  });

  // jsdom applies no stylesheet, so these pin the utilities; the effect is checked in a browser.
  test.each(["playful", "swiss", "soft"])("%s chart leaves the dashes unobstructed: no dots, flat line ends", async (look) => {
    published();
    renderHero(`?look=${look}`);
    expect(await chart()).toHaveClass(
      "[&_[data-chart-mark]]:hidden",
      "[&_[data-chart-line]]:[stroke-linecap:butt]",
      "[&_[data-chart-legend]_line]:[stroke-linecap:butt]",
      // The last axis label may reach past the plot into the card's padding.
      "[&_svg]:overflow-visible",
    );
  });

  test("keeps the dots while there is a single point, which has no line", async () => {
    vi.setSystemTime(new Date("2026-12-01T12:00:00Z"));
    published();
    renderHero();
    expect(await chart()).not.toHaveClass("[&_[data-chart-mark]]:hidden");
  });

  test("a published package with no downloads shows a real zero and its flat history", async () => {
    serve({ "bauhaus-react": { perDay: 0 }, "bauhaus-react-native": { perDay: 0 } });
    renderHero();
    const figure = await chart();
    expect(totals()).toEqual([
      ["bauhaus-react", "0"],
      ["bauhaus-react-native", "0"],
    ]);
    // The two newest days are not counted by npm yet.
    expect(cells(figure)).toContainEqual(["Dec 1", "0", "0"]);
  });

  test("shows a dash, announced as not available, and no chart for unpublished packages", async () => {
    serve({});
    renderHero();
    expect(await screen.findByText("No download history to chart.")).toHaveClass("min-h-60", "justify-center");
    expect(totals()).toEqual([
      ["bauhaus-react", "\u2014Not available"],
      ["bauhaus-react-native", "\u2014Not available"],
    ]);
    expect(screen.getAllByText("\u2014")[0]).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("figure")).toBeNull();
    expect(chartSlot()).toHaveClass("min-h-60");
  });

  test("charts only the package that has data", async () => {
    serve({ "bauhaus-react": { perDay: 1 } });
    renderHero();
    const figure = await screen.findByRole("figure", { name: "Downloads per day of bauhaus-react" });
    expect(totals()).toEqual([
      ["bauhaus-react", "3"],
      ["bauhaus-react-native", "\u2014Not available"],
    ]);
    expect(cells(figure)[0]).toEqual(["Label", "bauhaus-react"]);
  });

  test("changing the look re-skins the chart without asking npm again", async () => {
    mockMatchMedia({ [REDUCED]: true });
    const npm = published();
    renderHero("?look=playful");
    await chart();
    const requests = npm.urls.length;
    window.localStorage.clear();
    await userEvent.click(tryIt());
    expect((await chart()).querySelector("[data-chart-grid]")).not.toBeNull();
    expect(npm.urls).toHaveLength(requests);
  });

  test("a second visit is served from the cache", async () => {
    published();
    const first = renderHero();
    await chart();
    first.unmount();
    const npm = published();
    renderHero();
    await chart();
    expect(npm.urls).toEqual([]);
  });

  test("aborts the requests when it leaves the page", () => {
    const signals: AbortSignal[] = [];
    vi.stubGlobal("fetch", (_url: string, init: RequestInit) => {
      signals.push(init.signal!);
      return new Promise<Response>(() => {});
    });
    const view = renderHero();
    expect(signals.map((s) => s.aborted)).toEqual([false, false]);
    view.unmount();
    expect(signals.map((s) => s.aborted)).toEqual([true, true]);
  });

  test("gives up on a request that never answers", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
    vi.stubGlobal(
      "fetch",
      (_url: string, init: RequestInit) =>
        new Promise<Response>((_resolve, reject) => init.signal!.addEventListener("abort", () => reject(new Error("aborted")))),
    );
    renderHero();
    await act(() => vi.advanceTimersByTimeAsync(10_000));
    expect(totals()[0]).toEqual(["bauhaus-react", "\u2014Not available"]);
  });
});

test("the soft stat card is CardSoft's paper surface, with no override", () => {
  renderHero("?look=soft");
  const card = screen.getByText("Total npm downloads").closest("article");
  expect(card).toHaveClass("bg-bh-paper");
  expect(card).not.toHaveClass("bg-bh-charcoal");
});

test("quick repeated clicks always end on the selected look", () => {
  renderHero("?look=playful");
  // playful -> swiss -> soft -> playful, faster than one wipe.
  for (let i = 0; i < 3; i++) act(() => screen.getByRole("button", { name: "Try it" }).click());
  const wipe = screen.queryByTestId("shape-wipe");
  if (wipe) fireEvent.animationEnd(wipe);
  expect(screen.queryByTestId("shape-wipe")).toBeNull();
  expect(app()).toHaveAttribute("data-look", "playful");
});

test.each(["playful", "swiss", "soft"])("%s hero shows a square, a circle and a triangle instead of a player", (look) => {
  const { container } = renderHero(`?look=${look}`);
  expect(container.querySelector("audio")).toBeNull();
  const shapes = screen.getByTestId("hero-shapes");
  expect(shapes).toHaveAttribute("aria-hidden", "true");
  const [square, circle, triangle] = Array.from(shapes.children);
  expect(shapes.children).toHaveLength(3);
  expect(square).toHaveClass("rounded-none");
  expect(circle).toHaveClass("rounded-full");
  expect(triangle?.className).toContain("polygon(50%_0,100%_100%,0_100%)");
});

describe("look toast", () => {
  test("does not announce on mount", async () => {
    mockMatchMedia({ [REDUCED]: true });
    renderHero("?look=playful");
    await new Promise((r) => setTimeout(r, 50));
    expect(screen.queryByText("Playful look")).toBeNull();
    expect(screen.queryByText("Same components, new skin.")).toBeNull();
  });

  test("announces once per user-initiated look change", async () => {
    mockMatchMedia({ [REDUCED]: true });
    renderHero("?look=playful");
    await userEvent.click(tryIt());
    expect(await screen.findByText("Swiss look")).toBeInTheDocument();
    expect(screen.getAllByText("Swiss look")).toHaveLength(1);
  });
});

describe("headline wrapping", () => {
  test("never breaks mid-word and only splits into two columns from lg", () => {
    renderHero();
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.className).not.toContain("break-words");
    expect(h1.className).toContain("hyphens-none");
    const section = screen.getByRole("region", { name: "Introduction" });
    expect(section.className).toContain("lg:grid-cols-2");
    expect(section.className).not.toMatch(/(^|\s)md:grid-cols-2/);
  });
});
