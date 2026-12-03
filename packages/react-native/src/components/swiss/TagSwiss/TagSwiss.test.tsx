import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TagSwiss } from "./TagSwiss";

describe("TagSwiss", () => {
  it("is an outlined label with no fill", async () => {
    await render(<TagSwiss testID="tag">Beta</TagSwiss>);
    const box = StyleSheet.flatten(screen.getByTestId("tag").props.style);
    expect(box).toMatchObject({ borderWidth: 1, borderColor: color.ink });
    expect(box.backgroundColor).toBeUndefined();
  });
});
