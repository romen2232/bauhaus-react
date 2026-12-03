import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { CarouselSwiss } from "./CarouselSwiss";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

it("renders named previous and next buttons", async () => {
  await render(<CarouselSwiss label="Gallery"><Text>One</Text><Text>Two</Text></CarouselSwiss>);
  expect(screen.getByRole("button", { name: "Previous slide" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Next slide" })).toBeTruthy();
});
