import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { color } from "@bauhaus/tokens";
import { HighlightText } from "./HighlightText";

it("renders muted text with an ink Mark nested inside", async () => {
  await render(
    <HighlightText testID="p">
      Plain <HighlightText.Mark>marked</HighlightText.Mark> end
    </HighlightText>,
  );
  expect(StyleSheet.flatten(screen.getByTestId("p").props.style).color).toBe(color.mutedText);
  expect(StyleSheet.flatten(screen.getByText("marked").props.style).color).toBe(color.ink);
});
