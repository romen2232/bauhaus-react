import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { ChipSwiss } from "./ChipSwiss";

describe("ChipSwiss", () => {
  it("renders its label", async () => {
    await render(<ChipSwiss>1 Day</ChipSwiss>);
    expect(screen.getByText("1 Day")).toBeTruthy();
  });

  it("hides the icon from accessibility", async () => {
    await render(
      <ChipSwiss testID="chip" icon={<Text>i</Text>}>
        1 Day
      </ChipSwiss>,
    );
    expect(screen.getByTestId("chip-icon", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
  });

  it("renders no icon wrapper without an icon", async () => {
    await render(<ChipSwiss testID="chip">1 Day</ChipSwiss>);
    expect(screen.queryByTestId("chip-icon", { includeHiddenElements: true })).toBeNull();
  });
});
