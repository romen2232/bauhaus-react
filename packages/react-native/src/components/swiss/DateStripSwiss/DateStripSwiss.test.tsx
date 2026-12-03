import { color } from "@bauhaus/tokens";
import { CalendarDate } from "@internationalized/date";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { DateStripSwiss } from "./DateStripSwiss";

it("underlines only the selected day in ink", async () => {
  await render(<DateStripSwiss label="Day" start={new CalendarDate(2026, 12, 28)} defaultValue={new CalendarDate(2026, 12, 29)} />);
  const radios = screen.getAllByRole("radio");
  expect(StyleSheet.flatten(radios[1]!.props.style).borderColor).toBe(color.ink);
  expect(StyleSheet.flatten(radios[0]!.props.style).borderColor).toBe("transparent");
});
