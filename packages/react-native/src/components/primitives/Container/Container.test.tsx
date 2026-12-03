import { render, screen } from "@testing-library/react-native";
import { StyleSheet, Text, useWindowDimensions } from "react-native";
import { space } from "@bauhaus/tokens";
import { Container } from "./Container";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));
const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });

describe("Container", () => {
  it("is centered with mobile gutters below md", async () => {
    width(400);
    await render(<Container testID="c"><Text>x</Text></Container>);
    expect(StyleSheet.flatten(screen.getByTestId("c").props.style)).toMatchObject({
      width: "100%",
      maxWidth: 1280,
      alignSelf: "center",
      paddingHorizontal: space(4),
    });
  });

  it("widens the gutters from md", async () => {
    width(768);
    await render(<Container testID="c"><Text>x</Text></Container>);
    expect(StyleSheet.flatten(screen.getByTestId("c").props.style).paddingHorizontal).toBe(space(8));
  });

  it("wraps string children in Text", async () => {
    width(400);
    await render(<Container>plain</Container>);
    expect(screen.getByText("plain")).toBeTruthy();
  });
});
