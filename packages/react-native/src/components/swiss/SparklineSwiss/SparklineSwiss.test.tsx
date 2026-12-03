import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { SparklineSwiss } from "./SparklineSwiss";

const HID = { includeHiddenElements: true };
const six = [3, 5, 2, 8, 6, 9].map((value, i) => ({ label: `P${i + 1}`, value }));

describe("SparklineSwiss", () => {
  it("draws one 1px ink path and one accent dot, with no hit areas", async () => {
    await render(<SparklineSwiss testID="c" title="Trend" data={six} />);
    expect(svgProps("c-line").stroke).toEqual(svgColor(color.ink));
    expect(svgProps("c-line").strokeWidth).toBe(1);
    expect(svgProps("c-dot").fill).not.toEqual(svgColor(color.ink));
    expect(screen.queryByTestId("c-hit-0", HID)).toBeNull();
  });

  it("is 32 px tall by default and reads its values", async () => {
    await render(<SparklineSwiss testID="c" title="Trend" data={six} />);
    expect(screen.getByTestId("c-plot", HID).props.style).toMatchObject({ height: 32 });
    expect(screen.getByRole("image", { name: /^Trend\. Label P1: Value 3;/ })).toBeTruthy();
  });

  it("draws only a dot for one point and nothing for empty data", async () => {
    const { rerender } = await render(<SparklineSwiss testID="c" title="Trend" data={[six[0]!]} />);
    expect(screen.queryByTestId("c-line", HID)).toBeNull();
    expect(svgProps("c-dot").cx).toBe(160);
    await rerender(<SparklineSwiss testID="c" title="Trend" data={[]} />);
    expect(screen.queryByTestId("c-dot", HID)).toBeNull();
  });
});
