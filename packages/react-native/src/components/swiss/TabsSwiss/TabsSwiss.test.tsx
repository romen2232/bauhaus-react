import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TabsSwiss } from "./TabsSwiss";

const items = [
  { id: "a", title: "One", content: "First panel" },
  { id: "b", title: "Two", content: "Second panel" },
];
const flat = (name: string) => StyleSheet.flatten(screen.getByRole("tab", { name }).props.style);

it("underlines only the selected tab in ink", async () => {
  await render(<TabsSwiss label="Sections" items={items} />);
  expect(flat("One").borderColor).toBe(color.ink);
  expect(flat("Two").borderColor).toBe("transparent");
  expect(flat("One").borderBottomWidth).toBe(1);
});
