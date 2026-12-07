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

  test("the wordmark text collapses below sm but keeps the link named", () => {
    renderAt("/");
    const home = within(screen.getAllByRole("banner")[0]!).getByRole("link", { name: "bauhaus-react" });
    expect(home).toHaveAttribute("href", "/");
    expect(within(home).getByText("bauhaus-react").className).toContain("sr-only");
  });
});
