import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { ChipPlayful } from "./ChipPlayful";

describe("ChipPlayful", () => {
  it("renders its label", async () => {
    await render(<ChipPlayful>1 Day</ChipPlayful>);
    expect(screen.getByText("1 Day")).toBeTruthy();
  });

  it("hides the icon from accessibility", async () => {
    await render(
      <ChipPlayful testID="chip" icon={<Text>i</Text>}>
        1 Day
      </ChipPlayful>,
    );
    expect(screen.getByTestId("chip-icon", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
  });

  it("renders no icon wrapper without an icon", async () => {
    await render(<ChipPlayful testID="chip">1 Day</ChipPlayful>);
    expect(screen.queryByTestId("chip-icon", { includeHiddenElements: true })).toBeNull();
  });
});
