import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { HEX, SWISS_HEX } from "bauhaus-react";
import { routes } from "../routes";
import { TileMark } from "./TileMark";

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("TileMark", () => {
  test("obeys the form-colour pairing", () => {
    const { container } = render(<TileMark />);
    expect(container.querySelector(`rect[fill="${HEX.red}"]`)).toHaveAttribute("width", "50");
    expect(container.querySelector(`path[fill="${HEX.blue}"]`)).toHaveAttribute("d", "M50 50 V0 A50 50 0 0 1 100 50z");
    expect(container.querySelector(`polygon[fill="${HEX.yellow}"]`)).toHaveAttribute("points", "0,100 25,50 50,100");
    const circle = container.querySelector(`circle[fill="${HEX.ink}"]`);
    expect(circle).toHaveAttribute("cx", "75");
    expect(circle).toHaveAttribute("r", "18");
  });

  test("uses a paper circle on dark grounds", () => {
    const { container } = render(<TileMark onDark />);
    expect(container.querySelector(`circle[fill="${HEX.paper}"]`)).toBeInTheDocument();
    expect(container.querySelector(`circle[fill="${HEX.ink}"]`)).toBeNull();
  });
});

describe("site shell", () => {
  test("look select changes the look", async () => {
    const router = renderAt("/");
    await userEvent.click(screen.getByRole("button", { name: /Look/ }));
    await userEvent.click(screen.getByRole("option", { name: "Swiss" }));
    expect(router.state.location.search).toContain("look=swiss");
    expect(screen.getByRole("button", { name: /Look/ })).toHaveTextContent("Swiss");
  });

  test("look select is keyboard operable", async () => {
    const router = renderAt("/");
    const trigger = screen.getByRole("button", { name: /Look/ });
    for (let i = 0; i < 12 && document.activeElement !== trigger; i++) await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    expect(router.state.location.search).toMatch(/look=(playful|swiss|soft)/);
  });

  test("header nav links", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs/getting-started/install");
    expect(screen.getByRole("link", { name: "Colour" })).toHaveAttribute("href", "/docs/colour");
    expect(screen.getAllByRole("link", { name: "GitHub" })[0]).toHaveAttribute(
      "href",
      "https://github.com/romen2232/bauhaus-react",
    );
  });

  test.each(["/docs/components/nope", "/zzz"])("unknown route %s renders NotFound", (path) => {
    renderAt(path);
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
  });

  test("keeps the look in the URL while navigating", async () => {
    const router = renderAt("/?look=swiss");
    await userEvent.click(screen.getByRole("link", { name: "Docs" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/docs/getting-started/install"));
    await waitFor(() => expect(router.state.location.search).toContain("look=swiss"));
  });

  test("does not add a look param to the URL in mix", async () => {
    const router = renderAt("/");
    await userEvent.click(screen.getByRole("link", { name: "Docs" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/docs/getting-started/install"));
    expect(router.state.location.search).toBe("");
  });

  test("removes an invalid look param from the URL", async () => {
    const router = renderAt("/?look=neon");
    await waitFor(() => expect(router.state.location.search).toBe(""));
  });
});

describe("header and footer", () => {
  test("the header is one fixed 64px row so the sticky offsets stay correct", () => {
    renderAt("/");
    const header = screen.getAllByRole("banner")[0]!;
    expect(header.className).toContain("h-16");
    expect(header.className).toContain("flex-nowrap");
    expect(header.className).not.toContain("flex-wrap");
  });

  test("the footer names both packages", () => {
    renderAt("/");
    const footer = screen.getAllByRole("contentinfo").at(-1)!;
    expect(footer).toHaveTextContent("bauhaus-react and bauhaus-react-native · MIT licensed");
  });

  test("the GitHub link leaves the header below sm and stays reachable in the footer", () => {
    renderAt("/");
    const header = screen.getAllByRole("banner")[0]!;
    const inHeader = within(header).getByRole("link", { name: "GitHub" });
    expect(inHeader.className).toContain("hidden");
    expect(inHeader.className).toContain("sm:inline");
    const footer = screen.getAllByRole("contentinfo").at(-1)!;
    expect(within(footer).getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/romen2232/bauhaus-react",
    );
  });

  test("the logo link stays named while the package switch shows the package names", () => {
    renderAt("/");
    const home = within(screen.getAllByRole("banner")[0]!).getByRole("link", { name: "bauhaus-react" });
    expect(home).toHaveAttribute("href", "/");
    expect(within(home).getByText("bauhaus-react").className).toBe("sr-only");
  });

  test("the Colour link leaves the header below sm and stays in the docs menu", () => {
    renderAt("/docs/getting-started/install");
    const inHeader = within(screen.getAllByRole("banner")[0]!).getByRole("link", { name: "Colour" });
    expect(inHeader.className).toContain("hidden sm:inline");
    const docsNav = screen.getByRole("navigation", { name: "Documentation" });
    expect(within(docsNav).getByRole("link", { name: "Colour" })).toHaveAttribute("href", "/docs/colour");
  });
});

describe("package switch", () => {
  const header = () => screen.getAllByRole("banner")[0]!;
  const group = () => within(header()).getByRole("group", { name: "Package" });
  const web = () => within(group()).getByRole("button", { name: /^Web/ });
  const native = () => within(group()).getByRole("button", { name: /^Native/ });

  test("sits right after the logo and starts on bauhaus-react", () => {
    renderAt("/");
    const home = within(header()).getByRole("link", { name: "bauhaus-react" });
    expect(home.nextElementSibling).toBe(group());
    expect(web()).toHaveAttribute("aria-pressed", "true");
    expect(native()).toHaveAttribute("aria-pressed", "false");
  });

  test("names both packages in full on wide screens and shortly below lg", () => {
    renderAt("/");
    expect(within(web()).getByText("bauhaus-react").className).toContain("hidden lg:inline");
    expect(within(native()).getByText("bauhaus-react-native").className).toContain("hidden lg:inline");
    expect(within(native()).getByText("Native").className).toContain("lg:hidden");
    expect(native()).toHaveAttribute("title", "bauhaus-react-native");
  });

  test("switches the docs without leaving the page, and remembers the choice", async () => {
    const router = renderAt("/docs/components/button?look=swiss");
    await userEvent.click(native());
    expect(native()).toHaveAttribute("aria-pressed", "true");
    expect(web()).toHaveAttribute("aria-pressed", "false");
    expect(router.state.location.pathname).toBe("/docs/components/button");
    expect(router.state.location.search).toBe("?look=swiss");
    expect(window.localStorage.getItem("bauhaus-react:platform")).toBe("native");
  });

  test("opens on the remembered package", () => {
    window.localStorage.setItem("bauhaus-react:platform", "native");
    renderAt("/docs/getting-started/install");
    expect(native()).toHaveAttribute("aria-pressed", "true");
  });

  test("works from the keyboard", async () => {
    renderAt("/");
    for (let i = 0; i < 12 && document.activeElement !== native(); i++) await userEvent.tab();
    expect(native()).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(native()).toHaveAttribute("aria-pressed", "true");
  });
});

describe("remix", () => {
  const header = () => screen.getAllByRole("banner")[0]!;
  const remix = () => within(header()).queryByRole("button", { name: "Remix" });
  const arrangement = () =>
    within(screen.getByTestId("look-screens"))
      .getAllByRole("region")
      .map((r) => r.getAttribute("data-look"))
      .join(",");

  test("sits left of the look select while the look is Mix", () => {
    renderAt("/");
    const select = within(header()).getByRole("button", { name: /Look/ });
    expect(remix()!.compareDocumentPosition(select) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test.each(["playful", "swiss", "soft"])("is hidden for %s", (look) => {
    renderAt(`/?look=${look}`);
    expect(remix()).toBeNull();
  });

  test("hides and returns as the select changes", async () => {
    renderAt("/");
    const choose = async (name: string) => {
      await userEvent.click(within(header()).getByRole("button", { name: /Look/ }));
      await userEvent.click(screen.getByRole("option", { name }));
    };
    await choose("Swiss");
    expect(remix()).toBeNull();
    await choose("Mix");
    expect(remix()).not.toBeNull();
  });

  test("every click gives a different arrangement of the three looks", async () => {
    renderAt("/");
    let previous = arrangement();
    for (let i = 0; i < 12; i++) {
      await userEvent.click(remix()!);
      const next = arrangement();
      expect(next).not.toBe(previous);
      expect(next.split(",").sort()).toEqual(["playful", "soft", "swiss"]);
      previous = next;
    }
    expect(window.localStorage.getItem("bauhaus-react:mix")).toBe(previous);
  });

  test("works from the keyboard", async () => {
    renderAt("/");
    for (let i = 0; i < 12 && document.activeElement !== remix(); i++) await userEvent.tab();
    expect(remix()).toHaveFocus();
    const first = arrangement();
    await userEvent.keyboard("{Enter}");
    const second = arrangement();
    expect(second).not.toBe(first);
    await userEvent.keyboard(" ");
    expect(arrangement()).not.toBe(second);
    expect(remix()).toHaveFocus();
  });

  test("is only offered where there are screens to remix", () => {
    renderAt("/docs/getting-started/install");
    expect(remix()).toBeNull();
  });

  test("names itself on hover while it is only an icon", () => {
    renderAt("/");
    expect(remix()).toHaveAttribute("title", "Remix");
  });

  test("keeps the 64px header on one row on narrow screens", () => {
    renderAt("/");
    expect(within(remix()!).getByText("Remix").className).toContain("sr-only md:not-sr-only");
  });
});
