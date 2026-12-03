import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { ChipSoft } from "./ChipSoft";

describe("ChipSoft", () => {
  it("renders its label", async () => {
    await render(<ChipSoft>1 Day</ChipSoft>);
    expect(screen.getByText("1 Day")).toBeTruthy();
  });

  it("hides the icon from accessibility", async () => {
    await render(
      <ChipSoft testID="chip" icon={<Text>i</Text>}>
        1 Day
      </ChipSoft>,
    );
    expect(screen.getByTestId("chip-icon", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
  });

  it("renders no icon wrapper without an icon", async () => {
    await render(<ChipSoft testID="chip">1 Day</ChipSoft>);
    expect(screen.queryByTestId("chip-icon", { includeHiddenElements: true })).toBeNull();
  });
});
