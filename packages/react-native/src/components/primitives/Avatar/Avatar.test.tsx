import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { Avatar } from "./Avatar";

it("renders the image with source uri, alt label and cover resize", async () => {
  await render(<Avatar src="x.png" alt="Ada" />);
  const img = screen.getByLabelText("Ada");
  expect(img.type).toBe("Image");
  expect(img.props.source).toEqual({ uri: "x.png" });
  expect(img.props.resizeMode).toBe("cover");
});

it("renders no rings by default", async () => {
  await render(<Avatar src="x.png" alt="Ada" testID="a" />);
  expect(screen.queryAllByTestId(/^a-ring-/, { includeHiddenElements: true })).toHaveLength(0);
});

it("rings={3} renders three ring views, all hidden from accessibility, inset 8/16/24", async () => {
  await render(<Avatar src="x.png" alt="Ada" rings={3} testID="a" />);
  const rings = screen.getAllByTestId(/^a-ring-/, { includeHiddenElements: true });
  expect(rings).toHaveLength(3);
  expect(screen.queryAllByTestId(/^a-ring-/)).toHaveLength(0);
  rings.forEach((r, i) => {
    const s = StyleSheet.flatten(r.props.style);
    expect(s).toMatchObject({ position: "absolute", top: -8 * (i + 1), left: -8 * (i + 1), right: -8 * (i + 1), bottom: -8 * (i + 1), borderWidth: 1 });
  });
});

it("sizes the wrapper 40 / 64 / 128", async () => {
  const sizes = { sm: 40, md: 64, lg: 128 } as const;
  for (const [size, px] of Object.entries(sizes)) {
    await render(<Avatar src="x.png" alt="" size={size as keyof typeof sizes} testID={`s-${size}`} />);
    expect(StyleSheet.flatten(screen.getByTestId(`s-${size}`).props.style)).toMatchObject({ width: px, height: px });
  }
});

describe("image accessibility", () => {
  it("exposes a non-empty alt to screen readers through the alt prop", async () => {
    await render(<Avatar src="x.png" alt="Ada" />);
    expect(screen.getByLabelText("Ada").props.alt).toBe("Ada");
  });

  it("hides the image when alt is empty", async () => {
    await render(<Avatar src="x.png" alt="" />);
    const img = screen.root!.children.at(-1) as { props: Record<string, unknown> };
    expect(img.props).toMatchObject({ accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" });
  });
});
