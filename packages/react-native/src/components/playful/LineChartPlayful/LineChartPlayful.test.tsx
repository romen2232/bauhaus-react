import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { LineChartPlayful } from "./LineChartPlayful";

const pts = (...v: number[]) => v.map((value, i) => ({ label: ["Jan", "Feb", "Mar"][i]!, value }));

describe("LineChartPlayful", () => {
  it("draws each line in a palette colour over a 7px ink casing", async () => {
    await render(<LineChartPlayful testID="c" title="Trend" series={[{ id: "a", label: "A", data: pts(1, 2, 3) }, { id: "b", label: "B", data: pts(3, 2, 1) }]} />);
    expect(svgProps("c-line-0").stroke).toEqual(svgColor(color.red));
    expect(svgProps("c-line-1").stroke).toEqual(svgColor(color.blue));
    expect(svgProps("c-line-0").strokeWidth).toBe(3);
    expect(svgProps("c-casing-0").stroke).toEqual(svgColor(color.ink));
    expect(svgProps("c-casing-0").strokeWidth).toBe(7);
  });

  it("draws the casing before its line so it sits underneath", async () => {
    const { toJSON } = await render(<LineChartPlayful testID="c" title="Trend" data={pts(1, 2, 3)} />);
    const ids: string[] = [];
    const walk = (n: unknown) => {
      const node = n as { props?: { testID?: string }; children?: unknown[] } | null;
      if (!node || typeof node !== "object") return;
      if (node.props?.testID?.startsWith("c-")) ids.push(node.props.testID);
      (node.children ?? []).forEach(walk);
    };
    walk(toJSON());
    expect(ids.indexOf("c-casing-0")).toBeGreaterThan(-1);
    expect(ids.indexOf("c-casing-0")).toBeLessThan(ids.indexOf("c-line-0"));
  });

  it("tells series apart by dash too, keeping the casing solid", async () => {
    await render(<LineChartPlayful testID="c" title="Trend" series={["a", "b", "c"].map((id) => ({ id, label: id.toUpperCase(), data: pts(1, 2, 3) }))} />);
    expect([0, 1, 2].map((i) => svgProps(`c-line-${i}`).strokeDasharray)).toEqual([undefined, ["6", "4"], ["1", "4"]]);
    expect(svgProps("c-casing-1").strokeDasharray).toBeUndefined();
  });

  it("highlights a point on the first series: paper-filled and labelled", async () => {
    await render(<LineChartPlayful testID="c" title="Trend" series={[{ id: "a", label: "A", data: pts(1, 2, 3) }, { id: "b", label: "B", data: pts(3, 2, 1) }]} highlight="Feb" />);
    expect(svgProps("c-point-1").fill).toEqual(svgColor(color.paper));
  });

  it("shows a legend for two or more series, one swatch each, and none for a single series", async () => {
    await render(<LineChartPlayful testID="c" title="Trend" series={[{ id: "a", label: "A", data: pts(1, 2, 3) }, { id: "b", label: "B", data: pts(3, 2, 1) }]} />);
    const HID = { includeHiddenElements: true };
    expect(screen.getByTestId("c-legend", HID).props.accessibilityElementsHidden).toBe(true);
    expect(svgProps("c-legend-line-1").stroke).toEqual(svgColor(color.blue));
    expect(svgProps("c-legend-line-1").strokeDasharray).toEqual(["6", "4"]);
    await screen.unmount();
    await render(<LineChartPlayful testID="c" title="Trend" data={pts(1, 2, 3)} />);
    expect(screen.queryByTestId("c-legend", HID)).toBeNull();
  });
});
