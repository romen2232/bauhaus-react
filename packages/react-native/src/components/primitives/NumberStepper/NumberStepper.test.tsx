import { render, screen } from "@testing-library/react-native";
import { NumberStepper } from "./NumberStepper";

it("shows the value and hides the two ahead from accessibility", async () => {
  await render(<NumberStepper value={3} ahead={2} pad={2} />);
  expect(screen.getByText("03")).toBeTruthy();
  expect(screen.queryByText("04")).toBeNull();
  expect(screen.queryByText("05")).toBeNull();
  expect(screen.getByText("04", { includeHiddenElements: true })).toBeTruthy();
  expect(screen.getByText("05", { includeHiddenElements: true })).toBeTruthy();
});

it("ghosts one number when ahead is 1", async () => {
  await render(<NumberStepper value={1} ahead={1} />);
  expect(screen.getByText("2", { includeHiddenElements: true })).toBeTruthy();
  expect(screen.queryByText("3", { includeHiddenElements: true })).toBeNull();
});
