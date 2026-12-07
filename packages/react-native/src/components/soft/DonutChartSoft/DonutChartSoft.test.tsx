import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { DonutChartSoft } from "./DonutChartSoft";

const data = [{ label: "A", value: 4 }, { label: "B", value: 3 }, { label: "C", value: 2 }];

describe("DonutChartSoft", () => {
  it("cycles charcoal tints, with paper gaps", async () => {
    await render(<DonutChartSoft testID="c" title="Share" data={data} />);
    expect(svgProps("c-slice-0").fill).toEqual(svgColor(color.charcoal));
    expect(svgProps("c-slice-1").fillOpacity).toBe(0.8);
    expect(svgProps("c-slice-2").fillOpacity).toBe(0.65);
    expect(svgProps("c-slice-0").stroke).toEqual(svgColor(color.paper));
  });

  it("takes the tone on the highlighted slice", async () => {
    await render(<DonutChartSoft testID="c" title="Share" data={data} highlight="B" tone="red" />);
    expect(svgProps("c-slice-1").fill).toEqual(svgColor(color.red));
  });

  it("draws round legend swatches", async () => {
    await render(<DonutChartSoft testID="c" title="Share" data={[{ label: "A", value: 4 }, { label: "B", value: 3 }]} />);
    for (const i of [0, 1]) expect(screen.getByTestId(`c-swatch-${i}`, { includeHiddenElements: true }).type).toBe("RNSVGCircle");
  });
});
