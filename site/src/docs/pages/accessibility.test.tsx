import { color } from "@bauhaus/tokens";
import { render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "../../routes";
import { AVOID, NON_TEXT, SOFT_CHARCOAL } from "./Accessibility";
import { contrastRatio, formatRatio } from "./contrast";

const ratio = (a: keyof typeof color, b: keyof typeof color) => contrastRatio(color[a], color[b]);
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const KEYS = Object.keys(color) as (keyof typeof color)[];

function renderPage() {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ["/docs/accessibility"] })} />);
}

beforeEach(() => {
  window.localStorage.clear();
});

test("states WCAG 2.2 AA up front and is linked from the docs navigation", () => {
  renderPage();
  const h1 = screen.getByRole("heading", { level: 1, name: "Accessibility" });
  expect(h1.nextElementSibling).toHaveTextContent("WCAG 2.2 level AA");
  const nav = screen.getByRole("navigation", { name: "Documentation" });
  expect(within(nav).getByRole("link", { name: "Accessibility" })).toHaveAttribute("href", "/docs/accessibility");
});

test("tables every base colour against ink, paper and paper-white with computed ratios", () => {
  renderPage();
  const table = screen.getByRole("table", { name: "Contrast of every colour" });
  expect(within(table).getAllByRole("rowheader")).toHaveLength(KEYS.length);
  for (const key of KEYS) {
    const row = within(table).getByRole("rowheader", { name: `bh-${kebab(key)}` }).closest("tr")!;
    const cells = within(row).getAllByRole("cell").map((c) => c.textContent);
    const grounds = ["ink", "paper", "paperWhite"] as const;
    expect(cells).toHaveLength(grounds.length);
    grounds.forEach((g, i) => expect(cells[i], `${key} on ${g}`).toContain(formatRatio(ratio(key, g))));
  }
});

describe("pairs not to use", () => {
  test("covers the required combinations", () => {
    const has = (fg: string, bg: string) => AVOID.some((p) => p.fg === fg && p.bg === bg);
    for (const [fg, bg] of [
      ["yellow", "paper"],
      ["yellow", "paperWhite"],
      ["paperWhite", "red"],
      ["paper", "red"],
      ["red", "paper"],
      ["ink", "charcoal"],
      ["muted", "sand"],
      ["mutedText", "sand"],
    ]) {
      expect(has(fg!, bg!), `${fg} on ${bg}`).toBe(true);
    }
  });

  test.each(AVOID.map((p) => [`${p.fg} on ${p.bg}`, p] as const))("%s really fails", (_name, pair) => {
    expect(ratio(pair.fg, pair.bg)).toBeLessThan(pair.largeTextPasses ? 4.5 : 3);
    expect(ratio(pair.fg, pair.bg) >= 3).toBe(pair.largeTextPasses);
  });

  test("shows each pair with its computed ratio", () => {
    renderPage();
    const table = screen.getByRole("table", { name: "Pairs not to use" });
    const rows = within(table).getAllByRole("row").slice(1);
    expect(rows).toHaveLength(AVOID.length);
    AVOID.forEach((p, i) => expect(rows[i]).toHaveTextContent(formatRatio(ratio(p.fg, p.bg))));
  });
});

test("warns about neutral controls and muted text on charcoal, and points to the CardSoft body", () => {
  for (const p of SOFT_CHARCOAL) {
    expect(p.bg).toBe("charcoal");
    expect(ratio(p.fg, p.bg), p.what).toBeLessThan(3);
  }
  renderPage();
  const section = screen.getByRole("heading", { name: "Avoid: neutral Soft controls on charcoal" }).closest("section")!;
  for (const text of [/switch/i, /selected date/i, /description/i, /CardSoft header/, /paper body/]) expect(section).toHaveTextContent(text);
  for (const p of SOFT_CHARCOAL) expect(section).toHaveTextContent(formatRatio(ratio(p.fg, p.bg)));
});

test("recommends only the switch tone that reaches 3:1 on charcoal", () => {
  expect(ratio("yellow", "charcoal")).toBeGreaterThanOrEqual(3);
  expect(ratio("red", "charcoal")).toBeLessThan(3);
  expect(ratio("blue", "charcoal")).toBeLessThan(3);
  renderPage();
  expect(document.body).toHaveTextContent(`tone="yellow" (${formatRatio(ratio("yellow", "charcoal"))})`);
});

test("explains 3:1 non-text contrast with computed examples", () => {
  expect(NON_TEXT.some((p) => ratio(p.fg, p.bg) >= 3)).toBe(true);
  expect(NON_TEXT.some((p) => ratio(p.fg, p.bg) < 3)).toBe(true);
  renderPage();
  const table = screen.getByRole("table", { name: "Non-text contrast" });
  const rows = within(table).getAllByRole("row").slice(1);
  NON_TEXT.forEach((p, i) => {
    expect(rows[i]).toHaveTextContent(formatRatio(ratio(p.fg, p.bg)));
    expect(rows[i]).toHaveTextContent(ratio(p.fg, p.bg) >= 3 ? "Pass" : "Fail");
  });
});

test.each(["Reduced motion", "Focus rings", "Required labels"])("has a %s section", (name) => {
  renderPage();
  expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
});

test.each(["react", "react-native"])("the %s README links to the page", (pkg) => {
  const readme = readFileSync(resolve(import.meta.dirname, `../../../../packages/${pkg}/README.md`), "utf8");
  expect(readme).toContain("https://romen2232.github.io/bauhaus-react/docs/accessibility");
});

test("names the CardSoft header, not the whole card, as a paper focus-ring surface", () => {
  renderPage();
  expect(document.body).toHaveTextContent("paper on dark surfaces such as the CardSoft header and FooterSoft");
});
