import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../look/LookContext";
import { PlatformProvider } from "../platform/PlatformContext";
import { ComponentPage } from "./ComponentPage";
import { loadProps } from "./PropsTable";
import type { DocEntry } from "./registry/types";

vi.mock("../../../packages/core/src/manifest.ts", async (load) => ({
  ...(await load<object>()),
  WEB_ONLY: { ButtonSwiss: "It needs the DOM's clip-path." },
}));

const probe = (look: string) => (p: Record<string, unknown>) => (
  <output data-testid={`probe-${look}`}>{`${look}:${String(p.disabled)}:${String(p.label)}`}</output>
);

const entry: DocEntry = {
  slug: "button",
  title: "Button",
  group: "Actions",
  purpose: "Triggers an action.",
  principles: ["p2", "p9"],
  looks: {
    playful: { exportName: "ButtonPlayful", demo: probe("playful"), snippet: "<ButtonPlayful>Go</ButtonPlayful>" },
    swiss: { exportName: "ButtonSwiss", demo: probe("swiss"), snippet: "<ButtonSwiss>Go</ButtonSwiss>" },
    soft: { exportName: "ButtonSoft", demo: probe("soft"), snippet: "<ButtonSoft>Go</ButtonSoft>" },
  },
  controls: [
    { prop: "disabled", kind: "boolean", initial: false },
    { prop: "label", kind: "text", initial: "Save" },
  ],
  dos: ["Use one primary button per view."],
  donts: ["Do not put a soft button beside sharp ones."],
  a11y: ["Keyboard: Enter and Space activate."],
};

const agnostic: DocEntry = {
  slug: "grid",
  title: "Grid",
  group: "Layout & type",
  purpose: "Lays out children.",
  principles: ["p8"],
  agnostic: { exportNames: ["Grid"], demo: () => <p>grid demo</p>, snippet: "<Grid cols={3} />" },
  controls: [],
  dos: [],
  donts: [],
  a11y: [],
};

function renderPage(e: DocEntry, search = "") {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <LookProvider>
        <PlatformProvider>
          <ComponentPage entry={e} />
        </PlatformProvider>
      </LookProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

test("mix shows one row per look, in order, each with its export name and snippet", () => {
  renderPage(entry);
  const rows = screen.getAllByTestId("look-row");
  expect(rows.map((r) => r.getAttribute("aria-label"))).toEqual(["Playful", "Swiss", "Soft"]);
  expect(within(rows[0]!).getByText("ButtonPlayful")).toBeInTheDocument();
  expect(within(rows[2]!).getByText("<ButtonSoft>Go</ButtonSoft>")).toBeInTheDocument();
  expect(within(rows[1]!).getByText("<ButtonSwiss>Go</ButtonSwiss>").closest("pre")).not.toBeNull();
});

test("a single look filters to its row and enlarges it", () => {
  renderPage(entry, "?look=soft");
  const rows = screen.getAllByTestId("look-row");
  expect(rows).toHaveLength(1);
  expect(rows[0]).toHaveAttribute("aria-label", "Soft");
  expect(rows[0]).toHaveAttribute("data-size", "large");
});

test("the soft row is its own rounded container; sharp rows are not rounded", () => {
  renderPage(entry);
  const [playful, swiss, soft] = screen.getAllByTestId("look-row");
  expect(soft!.className).toContain("rounded-bh-soft");
  expect(playful!.className).not.toMatch(/rounded-(?!none)/);
  expect(swiss!.className).not.toMatch(/rounded-(?!none)/);
});

test("a look the component lacks shows a note", () => {
  const { soft: _soft, ...withoutSoft } = entry.looks!;
  renderPage({ ...entry, looks: withoutSoft }, "?look=soft");
  expect(screen.getByText("Not available in this look")).toBeInTheDocument();
});

test.each(["", "?look=swiss", "?look=soft"])("agnostic entries have one row (%s)", (search) => {
  renderPage(agnostic, search);
  expect(screen.getAllByTestId("look-row")).toHaveLength(1);
  expect(screen.getByText("grid demo")).toBeInTheDocument();
});

test("the playground updates every visible row", async () => {
  renderPage(entry);
  await userEvent.click(screen.getByRole("checkbox", { name: "disabled" }));
  for (const look of ["playful", "swiss", "soft"]) {
    expect(screen.getByTestId(`probe-${look}`)).toHaveTextContent(`${look}:true:Save`);
  }
  const label = screen.getByRole("textbox", { name: "label" });
  await userEvent.clear(label);
  await userEvent.type(label, "Send");
  expect(screen.getByTestId("probe-swiss")).toHaveTextContent("swiss:true:Send");
});

test("the props table lists own props and counts inherited DOM props", () => {
  renderPage(entry);
  const props = screen.getByRole("region", { name: "Props" });
  expect(within(props).getAllByRole("table").length).toBeGreaterThan(0);
  expect(within(props).getAllByRole("cell", { name: "tone" }).length).toBeGreaterThan(0);
  expect(within(props).getAllByText(/Inherits \d+ DOM props/).length).toBeGreaterThan(0);
});

test("do / don't and accessibility sections render", () => {
  renderPage(entry);
  expect(screen.getByText("Use one primary button per view.")).toBeInTheDocument();
  expect(screen.getByText("Do not put a soft button beside sharp ones.")).toBeInTheDocument();
  expect(screen.getByText("Keyboard: Enter and Space activate.")).toBeInTheDocument();
});

test("principle tags link to the principles page", () => {
  renderPage(entry);
  expect(screen.getByRole("link", { name: /P2/ })).toHaveAttribute("href", "/docs/principles#p2");
});

test("on this page lists the visible sections", () => {
  renderPage(entry);
  const toc = screen.getByRole("navigation", { name: "On this page" });
  const names = within(toc).getAllByRole("link").map((a) => a.textContent);
  expect(names).toEqual(["Playful", "Swiss", "Soft", "Playground", "Props", "Do / Don't", "Accessibility"]);
});

test("on this page follows the selected look", () => {
  renderPage(entry, "?look=swiss");
  const toc = screen.getByRole("navigation", { name: "On this page" });
  expect(within(toc).getAllByRole("link").map((a) => a.textContent)).toEqual([
    "Swiss",
    "Playground",
    "Props",
    "Do / Don't",
    "Accessibility",
  ]);
});

describe("soft view follows the soft corner rule", () => {
  const rounded = (el: Element | null) => expect(el?.className).toContain("rounded-bh-soft");
  const sharp = (el: Element | null) => expect(el?.className).not.toMatch(/rounded-(?!none)/);

  test("playground, props table and do / don't boxes are rounded", () => {
    renderPage(entry, "?look=soft");
    rounded(screen.getByTestId("playground"));
    for (const t of screen.getAllByTestId("props-table")) rounded(t);
    rounded(screen.getByTestId("do-list"));
    rounded(screen.getByTestId("dont-list"));
  });

  test("playground controls render the Soft components in Soft and Swiss ones elsewhere", () => {
    renderPage(entry, "?look=soft");
    expect(screen.getByTestId("playground").querySelector(".rounded-bh-soft-sm")).not.toBeNull();
    cleanup();
    renderPage(entry, "?look=swiss");
    expect(screen.getByTestId("playground").querySelector(".rounded-bh-soft-sm")).toBeNull();
  });

  test("the not-available box is rounded", () => {
    const { soft: _soft, ...withoutSoft } = entry.looks!;
    renderPage({ ...entry, looks: withoutSoft }, "?look=soft");
    rounded(screen.getByText("Not available in this look"));
  });

  test("the agnostic preview row is rounded", () => {
    renderPage(agnostic, "?look=soft");
    rounded(screen.getByTestId("look-row"));
  });

  test.each(["", "?look=swiss", "?look=playful"])("stays sharp in %s", (search) => {
    renderPage(entry, search);
    sharp(screen.getByTestId("playground"));
    for (const t of screen.getAllByTestId("props-table")) sharp(t);
    sharp(screen.getByTestId("do-list"));
    sharp(screen.getByTestId("dont-list"));
  });

  test("the agnostic preview stays sharp outside Soft", () => {
    renderPage(agnostic, "?look=swiss");
    sharp(screen.getByTestId("look-row"));
  });
});

describe("bauhaus-react-native docs", () => {
  beforeAll(() => loadProps("native"));

  const native = (e: DocEntry = entry, look = "") => renderPage(e, `?platform=native${look}`);
  const nativeEntry: DocEntry = {
    ...entry,
    looks: {
      ...entry.looks,
      playful: { ...entry.looks!.playful!, snippet: 'import { ButtonPlayful } from "bauhaus-react";', nativeSnippet: "<ButtonPlayful onPress={go} />" },
      soft: { ...entry.looks!.soft!, snippet: 'import { ButtonSoft } from "bauhaus-react";\n\n<ButtonSoft>Go</ButtonSoft>' },
    },
  };

  test("shows the native code samples", () => {
    native(nativeEntry);
    expect(within(screen.getByRole("region", { name: "Playful" })).getByText("<ButtonPlayful onPress={go} />")).toBeInTheDocument();
    const soft = within(screen.getByRole("region", { name: "Soft" })).getByText(/ButtonSoft>Go/);
    expect(soft.textContent).toBe('import { ButtonSoft } from "bauhaus-react-native";\n\n<ButtonSoft>Go</ButtonSoft>');
  });

  test("reads the prop tables from the native types", () => {
    native(entry, "&look=playful");
    const table = within(screen.getByRole("region", { name: "Props" })).getByTestId("props-table");
    expect(within(table).getByRole("cell", { name: "onPress" })).toBeInTheDocument();
    expect(within(table).queryByRole("cell", { name: "className" })).toBeNull();
  });

  test("says the previews render the web package", () => {
    native();
    const note = screen.getByText(/Previews on this page render bauhaus-react/);
    expect(within(note).getByRole("link", { name: "platform differences" })).toHaveAttribute(
      "href",
      "/docs/getting-started/install#platform-differences",
    );
  });

  test("shows the native wording of the page copy, field by field", () => {
    const withCopy: DocEntry = { ...entry, native: { purpose: "Runs an action when pressed.", a11y: ["A pressable with the button role."] } };
    native(withCopy);
    expect(screen.getByText("Runs an action when pressed.")).toBeInTheDocument();
    expect(screen.getByText("A pressable with the button role.")).toBeInTheDocument();
    expect(screen.queryByText("Keyboard: Enter and Space activate.")).toBeNull();
    expect(screen.getByText("Use one primary button per view.")).toBeInTheDocument();
    cleanup();
    renderPage(withCopy, "?platform=web");
    expect(screen.getByText("Keyboard: Enter and Space activate.")).toBeInTheDocument();
  });

  test("the web docs carry no such note", () => {
    renderPage(entry);
    expect(screen.queryByText(/Previews on this page render bauhaus-react/)).toBeNull();
  });

  test("a component listed as web-only says so with the reason, and has no native code or props", () => {
    native(entry, "&look=swiss");
    expect(screen.getByText("ButtonSwiss is not available in bauhaus-react-native. It needs the DOM's clip-path.")).toBeInTheDocument();
    expect(screen.queryByTestId("look-row")).toBeNull();
    expect(screen.queryByRole("region", { name: "Props" })).toBeNull();
  });

  test("a component the native package does not export says so", () => {
    const missing: DocEntry = { ...agnostic, agnostic: { ...agnostic.agnostic!, exportNames: ["Nope"] } };
    native(missing);
    expect(screen.getByText("Nope is not available in bauhaus-react-native yet.")).toBeInTheDocument();
  });

  test("in mix, the other looks stay documented beside the web-only one", () => {
    native();
    expect(screen.getAllByTestId("look-row").map((r) => r.getAttribute("aria-label"))).toEqual(["Playful", "Soft"]);
    expect(screen.getByText(/ButtonSwiss is not available in bauhaus-react-native/)).toBeInTheDocument();
  });
});
