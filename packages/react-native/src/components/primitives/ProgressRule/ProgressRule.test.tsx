import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { color } from "@bauhaus/tokens";
import { ProgressRule } from "./ProgressRule";

const fillWidth = () => StyleSheet.flatten(screen.getByTestId("p-fill", { includeHiddenElements: true }).props.style).width;

it.each([
  [Number.NaN, "0%"],
  [-1, "0%"],
  [2, "100%"],
  [0.4, "40%"],
])("Review Focus 5: value %p fills %s", async (value, expected) => {
  await render(<ProgressRule value={value} testID="p" />);
  expect(fillWidth()).toBe(expected);
});

it("with a label is a progressbar with a 0..100 value", async () => {
  await render(<ProgressRule value={0.4} label="Slides" testID="p" />);
  const bar = screen.getByRole("progressbar", { name: "Slides" });
  expect(bar.props.accessibilityValue).toEqual({ min: 0, max: 100, now: 40 });
});

it("without a label it is hidden from accessibility", async () => {
  await render(<ProgressRule value={0.4} testID="p" />);
  expect(screen.queryByTestId("p")).toBeNull();
  expect(screen.getByTestId("p", { includeHiddenElements: true })).toBeTruthy();
  expect(screen.queryByRole("progressbar")).toBeNull();
});

it("is a 2px rule track with a coloured fill", async () => {
  await render(<ProgressRule value={0.5} color="red" testID="p" />);
  expect(StyleSheet.flatten(screen.getByTestId("p", { includeHiddenElements: true }).props.style)).toMatchObject({ height: 2, backgroundColor: color.rule });
  expect(StyleSheet.flatten(screen.getByTestId("p-fill", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.red);
});
