import { accent, color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { RadioGroupSwiss } from "./RadioGroupSwiss";

const options = [
  { value: "a", label: "Free" },
  { value: "c", label: "Pro" },
];
const circle = (v: string) => StyleSheet.flatten(screen.getByTestId(`rg-circle-${v}`, { includeHiddenElements: true }).props.style);

describe("RadioGroupSwiss", () => {
  it("keeps the circle round with a hairline ink ring that turns solid ink when selected", async () => {
    await render(<RadioGroupSwiss label="Plan" options={options} defaultValue="a" testID="rg" />);
    expect(circle("c")).toMatchObject({ borderWidth: 1, borderColor: color.ink, backgroundColor: "transparent", borderRadius: 9999 });
    expect(circle("a").backgroundColor).toBe(color.ink);
    expect(StyleSheet.flatten(screen.getByTestId("rg-dot-a", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.paperWhite);
  });

  it("draws one accent rule on the option list while invalid, with no marker and the circles unchanged", async () => {
    await render(<RadioGroupSwiss label="Plan" options={options} testID="rg" />);
    const list = () => StyleSheet.flatten(screen.getByTestId("rg-options", { includeHiddenElements: true }).props.style);
    const valid = circle("a");
    expect(list()).toMatchObject({ borderLeftWidth: 1, borderLeftColor: "transparent", paddingLeft: 12 });
    await screen.unmount();
    await render(<RadioGroupSwiss label="Plan" options={options} isInvalid errorMessage="Pick one" testID="rg" />);
    expect(list()).toMatchObject({ borderLeftWidth: 1, borderLeftColor: color[accent.ref], paddingLeft: 12 });
    expect(circle("a")).toEqual(valid);
    expect(screen.queryByTestId("field-error-marker", { includeHiddenElements: true })).toBeNull();
  });

  it("selects on press and reports the choice while invalid", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupSwiss label="Plan" options={options} onChange={onChange} isInvalid errorMessage="Pick one" testID="rg" />);
    await fireEvent.press(screen.getByRole("radio", { name: "Pro" }));
    expect(onChange).toHaveBeenCalledWith("c");
  });
});
