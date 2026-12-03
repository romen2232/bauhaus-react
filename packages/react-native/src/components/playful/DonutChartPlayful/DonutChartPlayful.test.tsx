import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { DonutChartPlayful } from "./DonutChartPlayful";

const data = [{ label: "A", value: 4 }, { label: "B", value: 3 }, { label: "C", value: 2 }, { label: "D", value: 1 }];

describe("DonutChartPlayful", () => {
  it("cycles palette slices outlined in 2px ink", async () => {
    await render(<DonutChartPlayful testID="c" title="Share" data={data} />);
    expect([0, 1, 2, 3].map((i) => svgProps(`c-slice-${i}`).fill)).toEqual([color.red, color.blue, color.yellow, color.red].map(svgColor));
    expect(svgProps("c-slice-0").stroke).toEqual(svgColor(color.ink));
    expect(svgProps("c-slice-0").strokeWidth).toBe(2);
  });
});
