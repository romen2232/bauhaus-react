import { render, screen } from "@testing-library/react-native";
import { IndexCounter } from "./IndexCounter";

it("shows the padded index with a spoken label", async () => {
  await render(<IndexCounter current={1} total={5} />);
  expect(screen.getByText("01 / 05")).toBeTruthy();
  expect(screen.getByLabelText("1 of 5")).toBeTruthy();
});

it("shows only the current when there is no total", async () => {
  await render(<IndexCounter current={3} pad={3} />);
  expect(screen.getByText("003")).toBeTruthy();
  expect(screen.getByLabelText("3")).toBeTruthy();
});
