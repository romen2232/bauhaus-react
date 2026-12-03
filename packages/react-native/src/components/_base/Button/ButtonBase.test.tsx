import { buttonPlayfulRecipe, buttonSwissRecipe } from "@bauhaus/core";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { ButtonBase } from "./ButtonBase";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const swiss = buttonSwissRecipe({ variant: "solid", size: "md", disabled: false }).root;
const swissDisabled = buttonSwissRecipe({ variant: "solid", size: "md", disabled: true }).root;
const playful = buttonPlayfulRecipe({ variant: "solid", color: "yellow", size: "md", disabled: false }).root;

let openURL: jest.SpyInstance;
beforeEach(() => {
  jest.clearAllMocks(); // jest-expo's Linking.openURL is already a mock: counts would leak between tests
  openURL = jest.spyOn(Linking, "openURL").mockResolvedValue();
  jest.mocked(useReducedMotion).mockReturnValue(false);
});
afterEach(() => jest.restoreAllMocks());

describe("ButtonBase", () => {
  it("is a button named by its text", async () => {
    await render(<ButtonBase recipe={swiss}>Go</ButtonBase>);
    expect(screen.getByRole("button", { name: "Go" })).toBeOnTheScreen();
  });

  it("is a link when href is given", async () => {
    await render(<ButtonBase recipe={swiss} href="/x">Go</ButtonBase>);
    expect(screen.getByRole("link", { name: "Go" })).toBeOnTheScreen();
  });

  it("calls onPress when enabled", async () => {
    const onPress = jest.fn();
    await render(<ButtonBase recipe={swiss} onPress={onPress}>Go</ButtonBase>);
    await fireEvent.press(screen.getByRole("button"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("opens the href once after onPress", async () => {
    const onPress = jest.fn();
    await render(<ButtonBase recipe={swiss} href="/x" onPress={onPress}>Go</ButtonBase>);
    await fireEvent.press(screen.getByRole("link"));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(openURL).toHaveBeenCalledTimes(1);
    expect(openURL).toHaveBeenCalledWith("/x");
  });

  it("a disabled link calls neither Linking.openURL nor onPress", async () => {
    const onPress = jest.fn();
    await render(<ButtonBase recipe={swissDisabled} disabled href="/x" onPress={onPress}>Go</ButtonBase>);
    const link = screen.getByRole("link");
    expect(link).toBeDisabled();
    await fireEvent.press(link);
    expect(onPress).not.toHaveBeenCalled();
    expect(openURL).not.toHaveBeenCalled();
  });

  it("exposes the disabled state to assistive technology", async () => {
    await render(<ButtonBase recipe={swissDisabled} disabled>Go</ButtonBase>);
    expect(screen.getByRole("button").props.accessibilityState).toMatchObject({ disabled: true });
  });

  it("renders mixed text and element children without crashing, with the text inside a Text", async () => {
    await render(
      <ButtonBase recipe={swiss}>
        Save <View testID="icon" />
      </ButtonBase>,
    );
    expect(screen.getByTestId("icon")).toBeOnTheScreen();
    // getByText only matches text rendered inside a <Text>, so finding it proves the wrapping.
    expect(screen.getByText("Save")).toBeOnTheScreen();
  });

  it("renders a Fragment with text and an element without crashing", async () => {
    await render(
      <ButtonBase recipe={swiss}>
        <>
          Save <View testID="icon" />
        </>
      </ButtonBase>,
    );
    expect(screen.getByText("Save")).toBeOnTheScreen();
    expect(screen.getByTestId("icon")).toBeOnTheScreen();
  });

  it("keeps adjacent text and numbers in one label", async () => {
    await render(<ButtonBase recipe={swiss}>{3} items</ButtonBase>);
    expect(screen.getByText("3 items")).toBeOnTheScreen();
  });

  it("shows no shadow at rest and the lift shadow while pressed", async () => {
    await render(<ButtonBase recipe={playful} testID="b">Go</ButtonBase>);
    expect(screen.queryByTestId("b-shadow")).toBeNull();
    await fireEvent(screen.getByRole("button"), "pressIn");
    expect(screen.getByTestId("b-shadow")).toBeOnTheScreen();
    expect(StyleSheet.flatten(screen.getByRole("button").props.style).transform).toEqual([
      { translateX: -2 },
      { translateY: -2 },
    ]);
    await fireEvent(screen.getByRole("button"), "pressOut");
    expect(screen.queryByTestId("b-shadow")).toBeNull();
  });

  it("with reduce-motion the pressed Playful button shows the shadow and does not translate", async () => {
    jest.mocked(useReducedMotion).mockReturnValue(true);
    await render(<ButtonBase recipe={playful} testID="b">Go</ButtonBase>);
    await fireEvent(screen.getByRole("button"), "pressIn");
    expect(screen.getByTestId("b-shadow")).toBeOnTheScreen();
    expect(StyleSheet.flatten(screen.getByRole("button").props.style).transform).toBeUndefined();
  });

  it("passes accessibilityLabel through", async () => {
    await render(<ButtonBase recipe={swiss} accessibilityLabel="Close dialog">x</ButtonBase>);
    expect(screen.getByLabelText("Close dialog")).toBeOnTheScreen();
  });
});
