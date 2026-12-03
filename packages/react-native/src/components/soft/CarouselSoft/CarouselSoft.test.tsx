import { render, screen } from "@testing-library/react-native";
import { StyleSheet, Text } from "react-native";
import { CarouselSoft } from "./CarouselSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

it("rounds the viewport", async () => {
  await render(<CarouselSoft label="Gallery" testID="c"><Text>One</Text></CarouselSoft>);
  expect(StyleSheet.flatten(screen.getByTestId("c-viewport").props.style).borderRadius).toBeGreaterThan(0);
});
