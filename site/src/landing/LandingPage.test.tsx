import userEvent from "@testing-library/user-event";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../look/LookContext";
import { LandingPage } from "./LandingPage";
import { PRINCIPLES } from "./PrinciplesStrip";

function renderLanding(search = "") {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <LookProvider>
        <LandingPage />
      </LookProvider>
    </MemoryRouter>,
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
    screen.getByTestId("look-bands"),
    screen.getByRole("region", { name: "Principles" }),
    screen.getByRole("region", { name: "Install in 3 steps" }),
    screen.getByRole("link", { name: "Read the docs" }),
  ];
  for (let i = 0; i < order.length - 1; i++) {
    expect(order[i]!.compareDocumentPosition(order[i + 1]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  }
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

test("the Playful band presents the library itself", () => {
  renderLanding("?look=playful");
  const band = screen.getByRole("region", { name: "Playful" });
  expect(within(band).getByText("bauhaus-react")).toBeInTheDocument();
  expect(within(band).getByRole("link", { name: "Install" })).toHaveAttribute("href", "/docs/getting-started/install");
});

test("mix shows three bands", () => {
  renderLanding();
  const bands = screen.getByTestId("look-bands");
  for (const name of ["Playful", "Swiss", "Soft"]) {
    expect(within(bands).getByRole("region", { name })).toBeInTheDocument();
  }
});

test("a single look shows one large band", () => {
  renderLanding("?look=swiss");
  const bands = screen.getByTestId("look-bands");
  expect(within(bands).getAllByRole("region")).toHaveLength(1);
  expect(within(bands).getByRole("region", { name: "Swiss" })).toHaveAttribute("data-size", "large");
});

test("soft band is isolated in its own rounded container", () => {
  renderLanding();
  const bands = screen.getByTestId("look-bands");
  const soft = within(bands).getByRole("region", { name: "Soft" });
  expect(soft.parentElement).toBe(bands);
  expect(soft.className).toContain("rounded-bh-soft");
  for (const name of ["Playful", "Swiss"]) {
    expect(within(bands).getByRole("region", { name }).className).not.toMatch(/rounded-(?!none)/);
  }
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

test("install steps show the three commands", () => {
  renderLanding();
  const install = screen.getByRole("region", { name: "Install in 3 steps" });
  const text = install.textContent ?? "";
  expect(text).toContain("pnpm add bauhaus-react");
  expect(text).toContain('@import "bauhaus-react/theme.css";');
  expect(text).toContain('import { ButtonPlayful } from "bauhaus-react"');
  expect(within(install).getAllByRole("button", { name: /copy/i })).toHaveLength(3);
});

test.each(["", "?look=playful", "?look=swiss", "?look=soft"])("renders without React warnings (%s)", (search) => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  renderLanding(search);
  expect(error.mock.calls.map((c) => String(c[0]).slice(0, 160))).toEqual([]);
  error.mockRestore();
});

test("soft charts sit on paper cards, not charcoal (their marks are drawn for light grounds)", () => {
  renderLanding("?look=soft");
  const soft = screen.getByRole("region", { name: "Soft" });
  for (const title of ["Sessions this week", "Traffic sources"]) {
    const card = within(soft).getAllByText(title)[0]!.closest("article");
    expect(card, title).toHaveClass("bg-bh-paper");
    expect(card, title).not.toHaveClass("bg-bh-charcoal");
  }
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

test("the Soft app-sections nav switches the visible section", async () => {
  renderLanding("?look=soft");
  const soft = screen.getByRole("region", { name: "Soft" });
  const nav = within(soft).getByRole("navigation", { name: "App sections" });
  expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  expect(within(soft).getByText("Settings")).toBeInTheDocument();
  await userEvent.click(within(nav).getByRole("link", { name: "Stats" }));
  expect(within(nav).getByRole("link", { name: "Stats" })).toHaveAttribute("aria-current", "page");
  expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  expect(within(soft).queryByText("Settings")).not.toBeInTheDocument();
});
