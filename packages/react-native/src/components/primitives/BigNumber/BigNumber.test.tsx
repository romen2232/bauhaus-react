import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { color } from "@bauhaus/tokens";
import { BigNumber } from "./BigNumber";

it("renders value, label and caption", async () => {
  await render(<BigNumber value={42} label="Total" caption="since 2020" />);
  expect(screen.getByText("42")).toBeTruthy();
  expect(screen.getByText("Total")).toBeTruthy();
  expect(screen.getByText("since 2020")).toBeTruthy();
});

it("colours the numeral from the token", async () => {
  await render(<BigNumber value="7" color="blue" />);
  expect(StyleSheet.flatten(screen.getByText("7").props.style).color).toBe(color.blue);
});
