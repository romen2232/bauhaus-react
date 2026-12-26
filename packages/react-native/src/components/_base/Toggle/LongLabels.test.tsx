import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { BottomNavPlayful } from "../../playful/BottomNavPlayful";
import { CheckboxPlayful } from "../../playful/CheckboxPlayful";
import { RadioGroupPlayful } from "../../playful/RadioGroupPlayful";

const long = "A very long task title that cannot fit on one line of a phone";
const style = (text: string) => StyleSheet.flatten(screen.getByText(text).props.style);

describe("long labels on a narrow screen", () => {
  it("wraps a checkbox label beside its box", async () => {
    await render(<CheckboxPlayful label={long} />);
    expect(style(long).flexShrink).toBe(1);
  });

  it("wraps a radio label beside its circle", async () => {
    await render(<RadioGroupPlayful label="Pick" options={[{ value: "a", label: long }]} />);
    expect(style(long).flexShrink).toBe(1);
  });

  it("shares a bottom bar that is too narrow, keeping each label on one line", async () => {
    await render(<BottomNavPlayful label="Main" showLabels items={[{ href: "/a", label: "Bandeja", icon: null }]} testID="nav" />);
    const text = screen.getByText("Bandeja");
    expect(text.props.numberOfLines).toBe(1);
    expect(text.props.adjustsFontSizeToFit).toBe(true);
    expect(StyleSheet.flatten(screen.getByTestId("nav-item-0").props.style)).toMatchObject({ flexShrink: 1, minWidth: 0 });
  });
});
