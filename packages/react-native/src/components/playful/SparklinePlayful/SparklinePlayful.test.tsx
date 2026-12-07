import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { SparklinePlayful } from "./SparklinePlayful";

const data = [3, 5, 2].map((value, i) => ({ label: `P${i + 1}`, value }));

describe("SparklinePlayful", () => {
  it("draws an ink line and a blue dot outlined in ink, or the chosen tone", async () => {
    const { rerender } = await render(<SparklinePlayful testID="c" title="Trend" data={data} />);
    expect(svgProps("c-line").stroke).toEqual(svgColor(color.ink));
    expect(svgProps("c-dot").fill).toEqual(svgColor(color.blue));
    expect(svgProps("c-dot").stroke).toEqual(svgColor(color.ink));
    await rerender(<SparklinePlayful testID="c" title="Trend" data={data} tone="red" />);
    expect(svgProps("c-dot").fill).toEqual(svgColor(color.red));
  });
});
