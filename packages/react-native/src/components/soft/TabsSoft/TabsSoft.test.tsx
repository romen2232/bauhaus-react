import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TabsSoft } from "./TabsSoft";

const items = [
  { id: "a", title: "One", content: "First panel" },
  { id: "b", title: "Two", content: "Second panel" },
];

it("fills the selected tab charcoal on a sand list", async () => {
  await render(<TabsSoft label="Sections" items={items} testID="t" />);
  expect(StyleSheet.flatten(screen.getByRole("tab", { name: "One" }).props.style).backgroundColor).toBe(color.charcoal);
  expect(StyleSheet.flatten(screen.getByTestId("t-list").props.style).backgroundColor).toBe(color.sand);
});
