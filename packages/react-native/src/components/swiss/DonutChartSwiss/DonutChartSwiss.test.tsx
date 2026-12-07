import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { svgColor, svgProps, svgTexts } from "../../../test/svg-props";
import { DonutChartSwiss } from "./DonutChartSwiss";

const HID = { includeHiddenElements: true };
const four = [{ label: "A", value: 4 }, { label: "B", value: 3 }, { label: "C", value: 2 }, { label: "D", value: 1 }];

describe("DonutChartSwiss", () => {
  it("draws three slices at most, the rest grouped as Other", async () => {
    await render(<DonutChartSwiss testID="c" title="Share" data={four} />);
    expect([0, 1, 2].map((i) => svgProps(`c-slice-${i}`).d).every(Boolean)).toBe(true);
    expect(screen.queryByTestId("c-slice-3", HID)).toBeNull();
    expect(screen.getByRole("image").props.accessibilityLabel).toContain("Label Other: Value 3");
  });

  it("shows the formatted total in the centre, or centerLabel, with a caption", async () => {
    const { rerender } = await render(<DonutChartSwiss testID="c" title="Share" data={four} />);
    expect(svgTexts()).toContain("10");
    await rerender(<DonutChartSwiss testID="c" title="Share" data={four} centerLabel="Ten" centerCaption="in total" />);
    expect(svgTexts()).toEqual(expect.arrayContaining(["Ten", "IN TOTAL"]));
  });

  it("ends the spoken summary with the total", async () => {
    await render(<DonutChartSwiss title="Share" data={four} />);
    expect(screen.getByRole("image").props.accessibilityLabel.endsWith("Total 10.")).toBe(true);
  });

  it("hides the legend from accessibility and lists each label", async () => {
    await render(<DonutChartSwiss testID="c" title="Share" data={four.slice(0, 2)} showValues />);
    expect(screen.getByTestId("c-legend", HID).props.accessibilityElementsHidden).toBe(true);
    expect(screen.getByText("A", HID)).toBeTruthy();
    expect(screen.getByText("4", HID)).toBeTruthy();
  });

  it("puts the accent on the highlighted slice only", async () => {
    await render(<DonutChartSwiss testID="c" title="Share" data={four.slice(0, 3)} highlight="B" />);
    const accent = (i: number) => svgProps(`c-slice-${i}`).fill.payload;
    expect(accent(1)).not.toBe(accent(0));
    expect(accent(0)).toBe(svgColor(color.ink).payload);
  });

  it("draws the track for an all-zero chart and no slices", async () => {
    await render(<DonutChartSwiss testID="c" title="Share" data={four.map((d) => ({ ...d, value: 0 }))} />);
    expect(svgProps("c-track").fill).toEqual(svgColor(color.rule));
    expect(screen.queryByTestId("c-slice-0", HID)).toBeNull();
  });

  it("shows a slice's tooltip when pressed", async () => {
    await render(<DonutChartSwiss testID="c" title="Share" data={four.slice(0, 2)} />);
    await fireEvent.press(screen.getByTestId("c-slice-1", HID));
    expect(screen.getByText("B: 3", HID)).toBeTruthy();
  });

  it("renders empty and NaN data", async () => {
    const { rerender } = await render(<DonutChartSwiss title="Share" data={[]} />);
    await rerender(<DonutChartSwiss title="Share" data={[{ label: "A", value: Number.NaN }]} />);
    expect(screen.getByRole("image")).toBeTruthy();
  });

  it("draws square legend swatches", async () => {
    await render(<DonutChartSwiss testID="c" title="Share" data={four} />);
    for (const i of [0, 1, 2]) expect(screen.getByTestId(`c-swatch-${i}`, HID).type).toBe("RNSVGRect");
  });
});
