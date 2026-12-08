import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { mockMatchMedia } from "../../../vitest.setup";
import { LookProvider } from "../../look/LookContext";
import { PlatformProvider } from "../../platform/PlatformContext";
import { Hero, type HeroProps } from "./Hero";
import { heroLook } from "./heroKit";

const REDUCED = "(prefers-reduced-motion: reduce)";

function renderHero(search = "", props: HeroProps = {}) {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <LookProvider>
        <PlatformProvider>
          <Hero {...props} />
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

test.each(["playful", "swiss", "soft"])("%s hero shows the npm downloads of each package", (look) => {
  renderHero(`?look=${look}`, { downloads: { "bauhaus-react": 12345, "bauhaus-react-native": 0 } });
  expect(screen.getByText("Total npm downloads")).toBeInTheDocument();
  expect(totals()).toEqual([
    ["bauhaus-react", "12,345"],
    ["bauhaus-react-native", "0"],
  ]);
});

test("shows a dash, announced as not available, when there is no total", () => {
  renderHero();
  expect(totals()).toEqual([
    ["bauhaus-react", "\u2014Not available"],
    ["bauhaus-react-native", "\u2014Not available"],
  ]);
  expect(screen.getAllByText("\u2014")[0]).toHaveAttribute("aria-hidden", "true");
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
