import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { BarChartSoft } from "./BarChartSoft";

const HID = { includeHiddenElements: true };
const data = [{ label: "Jan", value: 3 }, { label: "Feb", value: 5 }];

describe("BarChartSoft", () => {
  it("draws rounded charcoal bars and one highlighted bar in its tone", async () => {
    await render(<BarChartSoft testID="c" title="Sales" data={data} highlight="Feb" tone="red" />);
    expect(svgProps("c-bar-0").fill).toEqual(svgColor(color.charcoal));
    expect(svgProps("c-bar-0").rx).toBe(6);
    expect(svgProps("c-bar-1").fill).toEqual(svgColor(color.red));
  });

  it("highlights in red by default, the Kandinsky bar", async () => {
    await render(<BarChartSoft testID="c" title="Sales" data={data} highlight="Feb" />);
    expect(svgProps("c-bar-1").fill).toEqual(svgColor(color.red));
  });
});
