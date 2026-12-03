import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { SparklineSoft } from "./SparklineSoft";

const data = [3, 5, 2].map((value, i) => ({ label: `P${i + 1}`, value }));

describe("SparklineSoft", () => {
  it("draws a charcoal line and a dot in the tone", async () => {
    await render(<SparklineSoft testID="c" title="Trend" data={data} tone="red" />);
    expect(svgProps("c-line").stroke).toEqual(svgColor(color.charcoal));
    expect(svgProps("c-dot").fill).toEqual(svgColor(color.red));
  });
});
