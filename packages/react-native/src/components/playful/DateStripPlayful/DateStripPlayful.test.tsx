import { color } from "@bauhaus/tokens";
import { CalendarDate } from "@internationalized/date";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { DateStripPlayful } from "./DateStripPlayful";

const start = new CalendarDate(2026, 12, 28);
const day = (i: number) => screen.getAllByRole("radio")[i]!;

describe("DateStripPlayful", () => {
  it("is a named radio group of seven days, each named by its full date", async () => {
    await render(<DateStripPlayful label="Delivery day" start={start} />);
    expect(screen.getByLabelText("Delivery day").props.accessibilityRole).toBe("radiogroup");
    expect(screen.getAllByRole("radio")).toHaveLength(7);
    expect(screen.getByRole("radio", { name: "Monday, December 28, 2026" })).toBeTruthy();
  });

  it("crosses a year boundary", async () => {
    await render(<DateStripPlayful label="Day" start={new CalendarDate(2026, 12, 30)} days={4} />);
    expect(screen.getByRole("radio", { name: "Friday, January 1, 2027" })).toBeTruthy();
  });

  it("reports a pressed day as a CalendarDate and checks it", async () => {
    const onChange = jest.fn();
    await render(<DateStripPlayful label="Day" start={start} onChange={onChange} />);
    await fireEvent.press(day(2));
    expect(onChange.mock.calls[0]?.[0].toString()).toBe(start.add({ days: 2 }).toString());
    expect(day(2).props.accessibilityState.checked).toBe(true);
    expect(day(0).props.accessibilityState.checked).toBe(false);
  });

  it("ignores a press on a disabled day", async () => {
    const onChange = jest.fn();
    await render(<DateStripPlayful label="Day" start={start} minValue={start.add({ days: 1 })} onChange={onChange} />);
    expect(day(0).props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(day(0));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("a value outside the strip checks no day and does not crash (Review Focus 4)", async () => {
    await render(<DateStripPlayful label="Day" start={start} value={start.add({ days: 30 })} />);
    expect(screen.getAllByRole("radio").map((r) => r.props.accessibilityState.checked)).toEqual(Array(7).fill(false));
  });

  it("uses the locale for weekday names", async () => {
    await render(<DateStripPlayful label="Jour" start={start} locale="fr-FR" days={1} />);
    expect(screen.getByText("lun.", { includeHiddenElements: true })).toBeTruthy();
  });

  it("hides the weekday and number from screen readers and fills the selected tile yellow", async () => {
    await render(<DateStripPlayful label="Day" start={start} defaultValue={start} />);
    expect(screen.getByText("28", { includeHiddenElements: true }).props.accessibilityElementsHidden).toBe(true);
    expect(StyleSheet.flatten(day(0).props.style).backgroundColor).toBe(color.yellow);
    expect(StyleSheet.flatten(day(1).props.style).backgroundColor).toBe(color.paper);
  });
});
