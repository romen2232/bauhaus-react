import { render, screen } from "@testing-library/react-native";
import { SectionLabel } from "./SectionLabel";

it("shows the marker in parentheses and the label", async () => {
  await render(<SectionLabel marker="P">Projects</SectionLabel>);
  expect(screen.getByText("(P)")).toBeTruthy();
  expect(screen.getByText("Projects")).toBeTruthy();
});

it("renders only the marker without children", async () => {
  await render(<SectionLabel marker="P" />);
  expect(screen.getByText("(P)")).toBeTruthy();
});
