import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TagPlayful } from "./TagPlayful";

describe("TagPlayful", () => {
  it("defaults to a sharp yellow tag with ink text", async () => {
    await render(<TagPlayful testID="tag">New</TagPlayful>);
    const box = StyleSheet.flatten(screen.getByTestId("tag").props.style);
    expect(box).toMatchObject({ backgroundColor: color.yellow, borderRadius: 0, alignSelf: "flex-start" });
    expect(StyleSheet.flatten(screen.getByText("New").props.style).color).toBe(color.ink);
  });

  it("uses paper text on navy", async () => {
    await render(<TagPlayful color="navy">New</TagPlayful>);
    expect(StyleSheet.flatten(screen.getByText("New").props.style).color).toBe(color.paper);
  });
});
