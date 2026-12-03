import { color } from "@bauhaus/tokens";
import { CalendarDate } from "@internationalized/date";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { DateStripSoft } from "./DateStripSoft";

it("fills the selected tile charcoal and leaves the others sand", async () => {
  await render(<DateStripSoft label="Day" start={new CalendarDate(2026, 12, 28)} defaultValue={new CalendarDate(2026, 12, 28)} />);
  const radios = screen.getAllByRole("radio");
  expect(StyleSheet.flatten(radios[0]!.props.style).backgroundColor).toBe(color.charcoal);
  expect(StyleSheet.flatten(radios[1]!.props.style).backgroundColor).toBe(color.sand);
});
