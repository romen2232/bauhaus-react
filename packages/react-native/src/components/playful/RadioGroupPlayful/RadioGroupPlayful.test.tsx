import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { RadioGroupPlayful } from "./RadioGroupPlayful";

const options = [
  { value: "a", label: "Free" },
  { value: "c", label: "Pro" },
];
const circle = (v: string) => StyleSheet.flatten(screen.getByTestId(`rg-circle-${v}`, { includeHiddenElements: true }).props.style);

describe("RadioGroupPlayful", () => {
  it("draws a round circle with a 2px ink ring on white", async () => {
    await render(<RadioGroupPlayful label="Plan" options={options} testID="rg" />);
    expect(circle("a")).toMatchObject({ borderWidth: 2, borderColor: color.ink, backgroundColor: color.paperWhite, borderRadius: 9999 });
  });

  it("fills the selected circle with the colour (ink by default) and the dot takes the text colour on it", async () => {
    await render(<RadioGroupPlayful label="Plan" options={options} defaultValue="a" testID="rg" />);
    expect(circle("a").backgroundColor).toBe(color.ink);
    expect(StyleSheet.flatten(screen.getByTestId("rg-dot-a", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.paper);
    await screen.unmount();
    await render(<RadioGroupPlayful label="Plan" options={options} defaultValue="c" color="yellow" testID="rg" />);
    expect(circle("c").backgroundColor).toBe(color.yellow);
    expect(StyleSheet.flatten(screen.getByTestId("rg-dot-c", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.ink);
  });

  it("selects on press", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupPlayful label="Plan" options={options} onChange={onChange} testID="rg" />);
    await fireEvent.press(screen.getByRole("radio", { name: "Pro" }));
    expect(onChange).toHaveBeenCalledWith("c");
  });
});
