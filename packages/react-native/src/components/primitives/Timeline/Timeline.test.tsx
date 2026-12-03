import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { color, text } from "@bauhaus/tokens";
import { Timeline } from "./Timeline";

const items = [{ year: "1919", content: "Founded" }, { year: "1933", content: "Closed" }];

it("is a list of years with their content", async () => {
  await render(<Timeline items={items} testID="t" />);
  expect(screen.getByTestId("t").props.accessibilityRole).toBe("list");
  expect(screen.getByText("1919")).toBeTruthy();
  expect(screen.getByText("Closed")).toBeTruthy();
});

it("sets years in large display type and rules each row", async () => {
  await render(<Timeline items={items} testID="t" />);
  expect(StyleSheet.flatten(screen.getByText("1919").props.style).fontSize).toBe(text["5xl"].size);
  expect(StyleSheet.flatten(screen.getByTestId("t-item-0").props.style)).toMatchObject({ borderTopWidth: 1, borderTopColor: color.rule });
});
