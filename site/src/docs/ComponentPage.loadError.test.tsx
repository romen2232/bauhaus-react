// Its own file: it replaces the native prop tables with a chunk that fails to load once.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../look/LookContext";
import { PlatformProvider } from "../platform/PlatformContext";
import { ComponentPage } from "./ComponentPage";
import { findEntry } from "./registry";

const chunk = vi.hoisted(() => ({ fail: true }));

vi.mock("../generated/props.native.json", async (load) => {
  if (chunk.fail) {
    chunk.fail = false;
    throw new Error("Failed to fetch dynamically imported module");
  }
  return load();
});

test("says when the native prop tables fail to load, and tries again on request", async () => {
  render(
    <MemoryRouter initialEntries={["/?platform=native&look=playful"]}>
      <LookProvider>
        <PlatformProvider>
          <ComponentPage entry={findEntry("button")!} />
        </PlatformProvider>
      </LookProvider>
    </MemoryRouter>,
  );
  expect(await screen.findByRole("alert")).toHaveTextContent("Could not load the bauhaus-react-native docs");
  await userEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(await screen.findByRole("cell", { name: "onPress" })).toBeInTheDocument();
  expect(screen.queryByRole("alert")).toBeNull();
});
