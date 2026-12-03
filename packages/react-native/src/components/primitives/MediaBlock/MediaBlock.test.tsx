import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { HEX } from "@bauhaus/tokens";
import { MediaBlock } from "./MediaBlock";

it('color="red" block background is HEX.red and is hidden from accessibility', async () => {
  await render(<MediaBlock src="b.jpg" alt="Building" color="red" testID="m" />);
  const block = screen.getByTestId("m-block", { includeHiddenElements: true });
  expect(StyleSheet.flatten(block.props.style).backgroundColor).toBe(HEX.red);
  expect(screen.queryByTestId("m-block")).toBeNull();
});

it("defaults to blue", async () => {
  await render(<MediaBlock src="b.jpg" alt="Building" testID="m" />);
  expect(StyleSheet.flatten(screen.getByTestId("m-block", { includeHiddenElements: true }).props.style).backgroundColor).toBe(HEX.blue);
});

it("renders a grayscale image with source uri and alt label", async () => {
  await render(<MediaBlock src="b.jpg" alt="Building" />);
  const img = screen.getByLabelText("Building");
  expect(img.type).toBe("Image");
  expect(img.props.source).toEqual({ uri: "b.jpg" });
  expect(StyleSheet.flatten(img.props.style).filter).toEqual([{ grayscale: 1 }]);
});

describe("image accessibility", () => {
  it("exposes a non-empty alt to screen readers through the alt prop", async () => {
    await render(<MediaBlock src="b.jpg" alt="Building" />);
    expect(screen.getByLabelText("Building").props.alt).toBe("Building");
  });

  it("hides the image when alt is empty", async () => {
    await render(<MediaBlock src="b.jpg" alt="" />);
    const img = screen.root!.children.at(-1) as { props: Record<string, unknown> };
    expect(img.props).toMatchObject({ accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" });
  });
});
