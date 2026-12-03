import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { color } from "@bauhaus/tokens";
import { RuledList } from "./RuledList";

const items = [{ content: "Zero" }, { content: "One", offset: 1 as const }, { content: "Two", offset: 2 as const }, { content: "Three", offset: 3 as const }];

it("is a list with a top rule", async () => {
  await render(<RuledList items={items} testID="l" />);
  const root = screen.getByTestId("l");
  expect(root.props.accessibilityRole).toBe("list");
  expect(StyleSheet.flatten(root.props.style)).toMatchObject({ borderTopWidth: 1, borderTopColor: color.rule });
});

it("offsets rows by eighths as a percentage of the row", async () => {
  await render(<RuledList items={items} testID="l" />);
  const pad = (i: number) => StyleSheet.flatten(screen.getByTestId(`l-item-${i}`).props.style).paddingLeft;
  expect([pad(0), pad(1), pad(2), pad(3)]).toEqual([0, "12.5%", "25%", "37.5%"]);
});

it("draws a bottom rule and uppercase body text per item", async () => {
  await render(<RuledList items={items} testID="l" />);
  expect(StyleSheet.flatten(screen.getByTestId("l-item-0").props.style)).toMatchObject({ borderBottomWidth: 1, borderBottomColor: color.rule });
  expect(StyleSheet.flatten(screen.getByText("Zero").props.style).textTransform).toBe("uppercase");
});
