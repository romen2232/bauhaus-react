import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { color } from "@bauhaus/tokens";
import { Stepper } from "./Stepper";

const steps = [{ label: "Arrive" }, { label: "Stay", color: "red" as const }, { label: "Leave" }];
const selected = (i: number) => screen.getByTestId(`s-step-${i}`).props.accessibilityState?.selected;

it("marks only the current step selected", async () => {
  await render(<Stepper current={1} steps={steps} testID="s" />);
  expect([selected(0), selected(1), selected(2)]).toEqual([false, true, false]);
  expect(screen.getByTestId("s").props.accessibilityRole).toBe("list");
});

it("numbers the steps from 1 and shows labels", async () => {
  await render(<Stepper current={0} steps={steps} testID="s" />);
  expect(screen.getByText("3")).toBeTruthy();
  expect(screen.getByText("Leave")).toBeTruthy();
});

it("joins steps with hidden dashed connectors, none after the last", async () => {
  await render(<Stepper current={0} steps={steps} testID="s" />);
  const links = screen.getAllByTestId("s-connector", { includeHiddenElements: true });
  expect(links).toHaveLength(2);
  expect(StyleSheet.flatten(links[0]!.props.style)).toMatchObject({ borderStyle: "dashed", borderLeftWidth: 2, borderColor: color.ink });
  expect(screen.queryAllByTestId("s-connector")).toHaveLength(0);
});

it("fills the dot from the step colour with readable text", async () => {
  await render(<Stepper current={0} steps={steps} testID="s" />);
  expect(StyleSheet.flatten(screen.getByTestId("s-dot-1").props.style).backgroundColor).toBe(color.red);
  expect(StyleSheet.flatten(screen.getByText("2").props.style).color).toBe(color.ink);
  expect(StyleSheet.flatten(screen.getByTestId("s-dot-0").props.style).backgroundColor).toBe(color.ink);
  expect(StyleSheet.flatten(screen.getByText("1").props.style).color).toBe(color.paper);
});
