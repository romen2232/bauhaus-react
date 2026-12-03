import { chartFrameSwissRecipe, chartSummary } from "@bauhaus/core";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { ChartFrame, chartFrameStyles } from "./ChartFrame";

const table = { headers: ["Month", "Value"], rows: [["Jan", "3"], ["Feb", "5"]], footer: ["Total", "8"] };
const styles = chartFrameStyles(chartFrameSwissRecipe);

const HID = { includeHiddenElements: true };
const layout = (width: number) => ({ nativeEvent: { layout: { width, height: 100, x: 0, y: 0 } } });

describe("ChartFrame", () => {
  it("is one image labelled with the spoken summary", async () => {
    await render(<ChartFrame title="Sales" height={120} table={table} styles={styles}>{() => null}</ChartFrame>);
    expect(screen.getByRole("image", { name: chartSummary("Sales", table) })).toBeTruthy();
  });

  it("shows the caption, but not with hideTitle (the label still starts with the title)", async () => {
    const { rerender } = await render(<ChartFrame title="Sales" height={120} table={table} styles={styles}>{() => null}</ChartFrame>);
    expect(screen.getByText("Sales")).toBeTruthy();
    await rerender(<ChartFrame title="Sales" hideTitle height={120} table={table} styles={styles}>{() => null}</ChartFrame>);
    expect(screen.queryByText("Sales")).toBeNull();
    expect(screen.getByRole("image").props.accessibilityLabel.startsWith("Sales.")).toBe(true);
  });

  it("reads No data for an empty table", async () => {
    await render(<ChartFrame title="Sales" height={120} table={{ headers: ["Month", "Value"], rows: [] }} styles={styles}>{() => null}</ChartFrame>);
    expect(screen.getByRole("image", { name: "Sales. No data." })).toBeTruthy();
  });

  it("draws at 320 before layout, ignores a 0 width, then redraws at the measured width", async () => {
    const draw = jest.fn((_w: number) => null);
    await render(<ChartFrame title="Sales" height={120} table={table} styles={styles} testID="c">{draw}</ChartFrame>);
    expect(draw).toHaveBeenLastCalledWith(320);
    await fireEvent(screen.getByTestId("c-plot", HID), "layout", layout(0));
    expect(draw).toHaveBeenLastCalledWith(320);
    await fireEvent(screen.getByTestId("c-plot", HID), "layout", layout(480.4));
    expect(draw).toHaveBeenLastCalledWith(480);
  });

  it("shows a tooltip hidden from accessibility", async () => {
    await render(
      <ChartFrame title="Sales" height={120} table={table} styles={styles} testID="c" tooltip={{ x: 40, y: 20, text: "Feb: 5" }}>
        {() => null}
      </ChartFrame>,
    );
    expect(screen.getByText("Feb: 5", { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId("c-tooltip", HID).props.accessibilityElementsHidden).toBe(true);
  });
});
