import { SOFT_HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TagSoft } from "./TagSoft";

const box = () => StyleSheet.flatten(screen.getByTestId("tag").props.style);

describe("TagSoft", () => {
  it("defaults to the neutral tone", async () => {
    await render(<TagSoft testID="tag">Draft</TagSoft>);
    expect(box().backgroundColor.toLowerCase()).toBe(SOFT_HEX.neutral.toLowerCase());
    expect(screen.getByText("Draft")).toBeTruthy();
  });

  it("fills the tone background", async () => {
    await render(<TagSoft testID="tag" tone="red">Late</TagSoft>);
    expect(box().backgroundColor.toLowerCase()).toBe(SOFT_HEX.red.toLowerCase());
  });

  it("labels numbers and mixed text as one string", async () => {
    await render(<TagSoft testID="tag">{"Q"}{3}</TagSoft>);
    expect(screen.getByText("Q3")).toBeTruthy();
  });
});
