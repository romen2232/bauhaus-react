import { PATTERN_TILES } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { svgColor, svgNodes, svgProps } from "../../../test/svg-props";
import { Pattern } from "./Pattern";

const HID = { includeHiddenElements: true };

describe("Pattern", () => {
  it.each(Object.entries(PATTERN_TILES))("%s defines a pattern tile of its size", async (kind, tile) => {
    await render(<Pattern testID="p" kind={kind as keyof typeof PATTERN_TILES} color="red" />);
    const [def] = svgNodes("RNSVGPattern");
    expect(def).toMatchObject({ width: tile.size, height: tile.size });
    expect(svgProps("p-mark-0").fill).toEqual(svgColor(HEX.red));
  });

  it("gives every instance its own definition id", async () => {
    await render(
      <>
        <Pattern testID="a" kind="halftone" />
        <Pattern testID="b" kind="halftone" />
      </>,
    );
    const [a, b] = svgNodes("RNSVGPattern").map((n) => n.name);
    expect(a).not.toBe(b);
    expect(svgProps("a-fill").fill).toMatchObject({ brushRef: a });
    expect(svgProps("b-fill").fill).toMatchObject({ brushRef: b });
  });

  it("draws grain as a dot field", async () => {
    await render(<Pattern testID="p" kind="grain" />);
    expect(svgNodes("RNSVGPattern")[0]).toMatchObject({ width: 64, height: 64 });
    expect(svgProps("p-mark-179")).toBeTruthy();
    expect(screen.queryByTestId("p-mark-180", HID)).toBeNull();
  });

  it("is hidden from accessibility", async () => {
    await render(<Pattern testID="p" kind="checker" />);
    expect(screen.getByTestId("p", HID).props.accessibilityElementsHidden).toBe(true);
  });
});
