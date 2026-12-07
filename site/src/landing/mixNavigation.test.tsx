import { act, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { MIX_STORAGE_KEY } from "../look/MixContext";
import { routes } from "../routes";

beforeEach(() => {
  window.localStorage.clear();
});

const order = () =>
  within(screen.getByTestId("look-screens"))
    .getAllByRole("region")
    .map((r) => r.getAttribute("data-look"));

test("the mix is picked once per page load across landing -> docs -> landing", async () => {
  const reads = vi.spyOn(Storage.prototype, "getItem");
  const router = createMemoryRouter(routes, { initialEntries: ["/"] });
  render(<RouterProvider router={router} />);
  const first = order();
  const persisted = window.localStorage[MIX_STORAGE_KEY];
  expect(persisted).toBe(first.join(","));

  await act(() => router.navigate("/docs/getting-started/install"));
  expect(screen.queryByTestId("look-screens")).toBeNull();
  await act(() => router.navigate("/"));

  expect(order()).toEqual(first);
  expect(window.localStorage[MIX_STORAGE_KEY]).toBe(persisted);
  // One pick means one read of the previous mix: a provider remounted with the page would read again.
  expect(reads.mock.calls.filter(([key]) => key === MIX_STORAGE_KEY)).toHaveLength(1);
  reads.mockRestore();
});
