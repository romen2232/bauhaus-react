import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "../../routes";

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("principles", () => {
  test("renders the research doc with stable anchors", () => {
    renderAt("/docs/principles");
    expect(screen.getByRole("heading", { level: 1, name: /Bauhaus Principles/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Unity of the arts, crafts and building" })).toHaveAttribute("id", "p1");
    expect(screen.getByRole("heading", { name: "Experiment and kinetic form" })).toHaveAttribute("id", "p11");
    for (let i = 1; i <= 11; i++) expect(document.getElementById(`p${i}`), `p${i}`).not.toBeNull();
  });

  test("renders the principle by look matrix as a table", () => {
    renderAt("/docs/principles");
    const tables = screen.getAllByRole("table");
    const matrix = tables.find((t) => within(t).queryByRole("columnheader", { name: "Playful" }));
    expect(matrix).toBeDefined();
    expect(within(matrix!).getAllByRole("row").length).toBeGreaterThan(11);
  });
});

describe("getting started", () => {
  test("install page shows the commands", () => {
    renderAt("/docs/getting-started/install");
    expect(screen.getByRole("heading", { level: 1, name: "Install" })).toBeInTheDocument();
    const text = document.body.textContent ?? "";
    expect(text).toContain("pnpm add bauhaus-react");
    expect(text).toContain('@source "../node_modules/bauhaus-react/dist";');
    expect(text).toContain('@import "bauhaus-react/theme.css";');
    expect(text).toMatch(/React 19/);
  });

  test("theme page shows the font setup", () => {
    renderAt("/docs/getting-started/theme");
    expect(screen.getByRole("heading", { level: 1, name: "Theme & fonts" })).toBeInTheDocument();
    const text = document.body.textContent ?? "";
    expect(text).toContain("pnpm add @fontsource/outfit @fontsource-variable/inter @fontsource/inter-tight");
    for (const line of [
      '@import "@fontsource/outfit/300.css";',
      '@import "@fontsource/outfit/400.css";',
      '@import "@fontsource/outfit/700.css";',
      '@import "@fontsource/outfit/800.css";',
      '@import "@fontsource-variable/inter";',
      '@import "@fontsource/inter-tight/400.css";',
    ]) {
      expect(text).toContain(line);
    }
  });

  test("an unknown getting-started page is not found", () => {
    renderAt("/docs/getting-started/zzz");
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });
});

describe("colour", () => {
  test("shows the same swatch on four grounds and recolours all of them together", async () => {
    renderAt("/docs/colour");
    const grounds = screen.getAllByTestId("ground").map((g) => g.getAttribute("data-ground")!.toLowerCase());
    expect(grounds).toEqual(["#f4efe6", "#ffffff", "#111111", "#1f5fd8"]);
    const colours = () => screen.getAllByTestId("swatch").map((s) => s.getAttribute("data-color")!.toLowerCase());
    expect(colours()).toEqual(Array(4).fill("#ea4535"));
    await userEvent.click(screen.getByRole("radio", { name: "Yellow" }));
    expect(colours()).toEqual(Array(4).fill("#f5b62a"));
  });

  test("lists every fill token with its hex", () => {
    renderAt("/docs/colour");
    const table = screen.getByRole("table", { name: "Colour tokens" });
    for (const [name, hex] of [
      ["bh-red", "#ea4535"],
      ["bh-yellow", "#f5b62a"],
      ["bh-blue", "#1f5fd8"],
      ["bh-ink", "#111111"],
      ["bh-paper", "#f4efe6"],
    ]) {
      const row = within(table).getByRole("row", { name: new RegExp(`^${name}\\s`) });
      expect(row.textContent?.toLowerCase()).toContain(hex);
    }
  });

  test("states the form-colour pairing", () => {
    renderAt("/docs/colour");
    expect(screen.getByRole("heading", { name: /Form and colour/ })).toBeInTheDocument();
  });
});

describe("principles anchors", () => {
  test("scrolls to the hash target", () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    renderAt("/docs/principles#p5");
    expect(scrollIntoView).toHaveBeenCalled();
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("p5"));
  });
});

describe("batch-2 docs", () => {
  test("install step 2 notes the fonts and links to the theme page", () => {
    renderAt("/docs/getting-started/install");
    const step2 = screen.getByRole("heading", { name: "2. Add the theme" });
    const step3 = screen.getByRole("heading", { name: "3. Use a component" });
    const note = screen.getByText(/fonts/i, { selector: "p" });
    expect(step2.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(note.compareDocumentPosition(step3) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(note).getByRole("link", { name: /Theme & fonts/ })).toHaveAttribute("href", "/docs/getting-started/theme");
  });

  test("theme page documents both soft radii and never lists teal or khaki", () => {
    renderAt("/docs/getting-started/theme");
    const text = document.body.textContent ?? "";
    expect(text).toContain("rounded-bh-soft-sm");
    expect(text).toContain("6px");
    expect(text).not.toMatch(/teal|khaki/i);
  });

  test("getting started states the tone / color rule", () => {
    renderAt("/docs/getting-started/install");
    expect(document.body.textContent).toMatch(/look components.*tone.*accent.*look-agnostic primitives.*color.*paint/s);
  });
});

describe("colour page 1.0 wording", () => {
  test("pairing is used in Playful and Mix, not everywhere", () => {
    renderAt("/docs/colour");
    const text = document.body.textContent ?? "";
    expect(text).toContain("Playful and Mix");
    expect(text).toMatch(/Soft and Swiss mosaics are deliberately neutral/);
    expect(text).not.toContain("on purpose, everywhere");
  });

  test("extended swatches are a separate group labelled opt-in and Playful only", async () => {
    renderAt("/docs/colour");
    const values = (name: string) =>
      within(screen.getByRole("radiogroup", { name })).getAllByRole("radio").map((r) => (r as HTMLInputElement).value);
    expect(values("Swatch colour")).toEqual(["red", "yellow", "blue"]);
    expect(values("Extended — opt-in, Playful only")).toEqual(["pink", "orange", "navy", "sky"]);
    await userEvent.click(screen.getByRole("radio", { name: "Pink" }));
    expect(screen.getAllByTestId("swatch").map((x) => x.getAttribute("data-color")!.toLowerCase())).toEqual(Array(4).fill("#ff77a8"));
    expect(screen.getByRole("radio", { name: "Red" })).not.toBeChecked();
  });

  test("hex values display in lowercase and the table omits teal and khaki", () => {
    renderAt("/docs/colour");
    const table = screen.getByRole("table", { name: "Colour tokens" });
    for (const cell of within(table).getAllByRole("cell")) {
      const t = cell.textContent ?? "";
      if (/^#/.test(t)) expect(t).toBe(t.toLowerCase());
    }
    expect(table.textContent).not.toMatch(/teal|khaki/i);
  });

  test("documents the soft radius tokens", () => {
    renderAt("/docs/colour");
    expect(document.body.textContent).toContain("--radius-bh-soft-sm");
  });
});

describe("soft view follows the soft corner rule on doc pages", () => {
  test("code blocks are rounded in Soft and sharp elsewhere", () => {
    renderAt("/docs/getting-started/install?look=soft");
    for (const pre of document.querySelectorAll("pre")) expect(pre.className).toContain("rounded-bh-soft");
  });

  test("code blocks stay sharp in Swiss", () => {
    renderAt("/docs/getting-started/install?look=swiss");
    for (const pre of document.querySelectorAll("pre")) expect(pre.className).not.toContain("rounded-bh-soft");
  });

  test("colour grounds grid and swatches are rounded in Soft, sharp in Swiss", () => {
    const { unmount } = render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ["/docs/colour?look=soft"] })} />);
    expect(screen.getAllByTestId("ground")[0]!.closest("[data-testid='grounds']")?.className).toContain("rounded-bh-soft");
    for (const s of screen.getAllByTestId("swatch")) expect(s.className).toContain("rounded-bh-soft");
    unmount();
    renderAt("/docs/colour?look=swiss");
    expect(screen.getAllByTestId("ground")[0]!.closest("[data-testid='grounds']")?.className).not.toContain("rounded-bh-soft");
    for (const s of screen.getAllByTestId("swatch")) expect(s.className).not.toContain("rounded-bh-soft");
  });
});

describe("mixing looks guide", () => {
  const tokens = (el: Element) => (el.getAttribute("class") ?? "").split(/\s+/);
  const every = (el: Element) => [el, ...el.querySelectorAll("*")];
  const pieces = (example: HTMLElement) => [...within(example).getByTestId("row").children];

  /** What each rule looks at in a rendered example: one value is a pass, two is a break. */
  const RULES = {
    corners: (row: Element[]) => new Set(row.map((el) => tokens(el).some((t) => /^rounded-(?!none)/.test(t)))),
    shadows: (row: Element[]) => new Set(row.map((el) => tokens(el).includes("shadow-bh-hard"))),
    type: (row: Element[]) => new Set(row.flatMap(every).flatMap((el) => tokens(el).filter((t) => /^font-bh-(display|grotesk)$/.test(t)))),
  };
  const accents = (row: Element[]) => row.flatMap(every).filter((el) => tokens(el).some((t) => /^bg-bh-(accent|red|blue|yellow)$/.test(t))).length;

  const guide = () => {
    renderAt("/docs/getting-started/mixing-looks");
    return { dos: screen.getAllByTestId(/^do-/), donts: screen.getAllByTestId(/^dont-/) };
  };

  test.each(["The corner rule", "Shadows", "One accent", "Headings"])("has a section on %s with a Do and a Don't", (name) => {
    guide();
    const section = screen.getByRole("heading", { level: 2, name }).closest("section")!;
    expect(within(section).getAllByTestId(/^do-/).length).toBeGreaterThan(0);
    expect(within(section).getAllByTestId(/^dont-/).length).toBeGreaterThan(0);
  });

  test("every Do example obeys every rule", () => {
    for (const example of guide().dos) {
      const id = example.getAttribute("data-testid")!;
      const row = pieces(example);
      expect(row.length, id).toBeGreaterThan(0);
      expect(RULES.corners(row).size, `${id} corners`).toBe(1);
      expect(RULES.shadows(row).size, `${id} shadows`).toBe(1);
      expect(RULES.type(row).size, `${id} type`).toBeLessThanOrEqual(1);
      expect(accents(row), `${id} accent`).toBeLessThanOrEqual(1);
    }
  });

  test("every Don't example really breaks the rule it illustrates", () => {
    for (const example of guide().donts) {
      const id = example.getAttribute("data-testid")!;
      const rule = id.split("-")[1] as keyof typeof RULES | "accent";
      const row = pieces(example);
      if (rule === "accent") expect(accents(row), id).toBeGreaterThan(1);
      else expect(RULES[rule](row).size, id).toBe(2);
    }
  });

  test("a tag in a row is centred with its buttons, in the examples and the snippet", () => {
    const { dos, donts } = guide();
    const tags = [...dos, ...donts].flatMap(pieces).filter((el) => el.textContent === "New");
    expect(tags.length).toBeGreaterThan(0);
    for (const tag of tags) {
      expect(tokens(tag)).toContain("self-center");
      expect(tokens(tag)).not.toContain("self-start");
    }
    expect(document.querySelector("pre")!.textContent).toContain('<TagPlayful tone="yellow" className="self-center">');
  });

  test("a Soft group sits in its own rounded container", () => {
    guide();
    expect(within(screen.getByTestId("do-corners-soft")).getByTestId("row").className).toContain("rounded-bh-soft");
  });

  test("says Swiss is square and Playful buttons are pills, and drops the old claim", () => {
    guide();
    const text = document.body.textContent ?? "";
    expect(text).toMatch(/Swiss is square/);
    expect(text).toMatch(/Playful buttons[^.]*pills/);
    expect(text).not.toContain("share sharp corners");
  });

  test("the snippet never puts a Playful button in a Swiss row", () => {
    guide();
    for (const pre of document.querySelectorAll("pre")) expect(pre.textContent).not.toContain("ButtonPlayful");
  });
});

describe("bauhaus-react-native getting started", () => {
  const text = () => document.body.textContent ?? "";

  test("install page installs the native package and its peers, with no CSS step", () => {
    renderAt("/docs/getting-started/install?platform=native");
    expect(screen.getByRole("heading", { level: 1, name: "Install" })).toBeInTheDocument();
    expect(text()).toContain("npm install bauhaus-react-native");
    expect(text()).toContain("npx expo install react-native-svg react-native-reanimated react-native-worklets expo-font");
    expect(text()).not.toContain("theme.css");
    expect(text()).not.toContain("pnpm add bauhaus-react\n");
    expect(text()).toContain('from "bauhaus-react-native"');
  });

  test("install page shows the support matrix from the package README", () => {
    renderAt("/docs/getting-started/install?platform=native");
    const matrix = screen.getAllByRole("table").find((t) => within(t).queryByRole("columnheader", { name: "Minimum version" }));
    expect(matrix).toBeDefined();
    const rn = within(matrix!).getByRole("cell", { name: "React Native" }).closest("tr")!;
    expect(rn).toHaveTextContent("0.88.0");
  });

  test("install page lists the platform differences under a stable anchor", () => {
    renderAt("/docs/getting-started/install?platform=native");
    expect(screen.getByRole("heading", { name: "Platform differences" })).toHaveAttribute("id", "platform-differences");
    expect(screen.getByText(/Wordmark is static/).closest("li")).not.toBeNull();
  });

  test("theme page registers the fonts with expo-font instead of CSS", () => {
    renderAt("/docs/getting-started/theme?platform=native");
    expect(screen.getByRole("heading", { level: 1, name: "Theme & fonts" })).toBeInTheDocument();
    expect(text()).toContain('import { useFonts } from "expo-font";');
    expect(text()).toContain('"Outfit-Regular": Outfit_400Regular');
    expect(text()).not.toContain("@fontsource");
    expect(text()).not.toContain("@theme");
    expect(text()).toContain("SOFT_HEX");
  });

  test("mixing looks shows the example in React Native", () => {
    renderAt("/docs/getting-started/mixing-looks?platform=native");
    const code = screen.getByText(/Soft gets its own rounded container/, { selector: "code" });
    expect(code.textContent).toContain('from "bauhaus-react-native"');
    expect(code.textContent).toContain("<View");
    expect(code.textContent).not.toContain("className");
  });

  test("the web pages are unchanged", () => {
    renderAt("/docs/getting-started/mixing-looks");
    const code = screen.getByText(/Soft gets its own rounded container/, { selector: "code" });
    expect(code.textContent).toContain("className");
  });
});

describe("code blocks", () => {
  test("a labelled block keeps its copy button on the code, not on the label", () => {
    renderAt("/docs/getting-started/theme");
    const caption = screen.getAllByText("CSS", { selector: "figcaption" })[0]!;
    const figure = caption.closest("figure")!;
    const copy = within(figure).getByRole("button", { name: /copy/i });
    expect(copy.parentElement!.querySelector("pre")).not.toBeNull();
    expect(copy.parentElement!.contains(caption)).toBe(false);
  });
});

describe("web install: client components", () => {
  test('names every family that is marked "use client"', () => {
    renderAt("/docs/getting-started/install?platform=web");
    const note = screen.getByText(/are marked/, { selector: "p" });
    const families = ["Tabs", "MenuOverlay", "Modal", "ToastRegion", "toast", "Carousel", "DateStrip", "AudioPlayer", "Table", "TextField", "TextArea", "Select", "Checkbox", "RadioGroup", "Switch", "BarChart", "LineChart", "DonutChart", "Sparkline"];
    expect(families.filter((f) => !new RegExp(`\\b${f}\\b`).test(note.textContent!))).toEqual([]);
    expect(note).not.toHaveTextContent("React Aria Components");
  });
});
