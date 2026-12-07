// Its own file: the prop tables are cached per module graph, and this test needs them not loaded yet.
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../look/LookContext";
import { PlatformProvider } from "../platform/PlatformContext";
import { ComponentPage } from "./ComponentPage";
import { findEntry } from "./registry";

test("the native docs wait for the native prop tables, then show them", async () => {
  render(
    <MemoryRouter initialEntries={["/?platform=native&look=playful"]}>
      <LookProvider>
        <PlatformProvider>
          <ComponentPage entry={findEntry("button")!} />
        </PlatformProvider>
      </LookProvider>
    </MemoryRouter>,
  );
  expect(screen.getByRole("status")).toHaveTextContent("Loading the bauhaus-react-native docs");
  expect(await screen.findByRole("cell", { name: "onPress" })).toBeInTheDocument();
  expect(screen.queryByRole("status")).toBeNull();
});
