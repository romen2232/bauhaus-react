import { color } from "@bauhaus/tokens";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { AccessibilityInfo, StyleSheet, Text } from "react-native";
import { Pressable } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { ButtonPlayful } from "../ButtonPlayful/ButtonPlayful";
import { ModalPlayful } from "./ModalPlayful";

// Jest has no native node handles, so give every node one.
jest.mock("react-native/Libraries/ReactNative/RendererProxy", () => ({ ...jest.requireActual("react-native/Libraries/ReactNative/RendererProxy"), findNodeHandle: jest.fn(() => 42) }));

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => true),
    useSharedValue: (v: number) => require("react").useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: (v: number) => v,
  };
});

const panel = () => screen.getByTestId("m-panel");
const requestClose = async () => act(async () => screen.getByTestId("m").parent?.props.onRequestClose());
const trigger = <ButtonPlayful>Open</ButtonPlayful>;

beforeEach(() => {
  jest.mocked(useReducedMotion).mockReturnValue(true);
  jest.spyOn(AccessibilityInfo, "setAccessibilityFocus").mockImplementation(() => {});
});

describe("ModalPlayful", () => {
  it("opens from its trigger as a panel labelled with the title, with a header-role title", async () => {
    await render(<ModalPlayful title="Edit" trigger={trigger} testID="m">Body text</ModalPlayful>);
    expect(screen.queryByText("Body text")).toBeNull();
    await fireEvent.press(screen.getByRole("button", { name: "Open" }));
    expect(panel().props.accessibilityLabel).toBe("Edit");
    expect(screen.getByRole("header", { name: "Edit" })).toBeTruthy();
    expect(screen.getByText("Body text")).toBeTruthy();
  });

  it("a scrim press closes a dismissable dialog and reports it", async () => {
    const onOpenChange = jest.fn();
    await render(<ModalPlayful title="Edit" defaultOpen onOpenChange={onOpenChange} testID="m">Body</ModalPlayful>);
    await fireEvent.press(screen.getByTestId("m-scrim", { includeHiddenElements: true }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText("Body")).toBeNull();
  });

  it("alertdialog ignores a scrim press but closes on Android back (Review Focus 3)", async () => {
    const onOpenChange = jest.fn();
    await render(<ModalPlayful title="Delete?" role="alertdialog" defaultOpen onOpenChange={onOpenChange} testID="m">Body</ModalPlayful>);
    await fireEvent.press(screen.getByTestId("m-scrim", { includeHiddenElements: true }));
    expect(screen.getByText("Body")).toBeTruthy();
    expect(onOpenChange).not.toHaveBeenCalled();
    await requestClose();
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText("Body")).toBeNull();
  });

  it("isDismissable={false} ignores the scrim but still closes on Android back (Review Focus 3)", async () => {
    await render(<ModalPlayful title="Edit" isDismissable={false} defaultOpen testID="m">Body</ModalPlayful>);
    await fireEvent.press(screen.getByTestId("m-scrim", { includeHiddenElements: true }));
    expect(screen.getByText("Body")).toBeTruthy();
    await requestClose();
    expect(screen.queryByText("Body")).toBeNull();
  });

  it("a controlled isOpen stays open after a close request until the parent flips it", async () => {
    const onOpenChange = jest.fn();
    const ui = (isOpen: boolean) => <ModalPlayful title="Edit" isOpen={isOpen} onOpenChange={onOpenChange} testID="m">Body</ModalPlayful>;
    await render(ui(true));
    await requestClose();
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByText("Body")).toBeTruthy();
    await screen.rerender(ui(false));
    expect(screen.queryByText("Body")).toBeNull();
  });

  it("a render-function footer's close() closes it", async () => {
    await render(
      <ModalPlayful title="Edit" defaultOpen testID="m" footer={({ close }) => <Pressable accessibilityRole="button" accessibilityLabel="Done" onPress={close}><Text>Done</Text></Pressable>}>
        Body
      </ModalPlayful>,
    );
    await fireEvent.press(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByText("Body")).toBeNull();
  });

  it("a disabled trigger does not open it", async () => {
    await render(<ModalPlayful title="Edit" trigger={<ButtonPlayful disabled>Open</ButtonPlayful>} testID="m">Body</ModalPlayful>);
    await fireEvent.press(screen.getByRole("button", { name: "Open" }));
    expect(screen.queryByText("Body")).toBeNull();
  });

  it("asks the screen reader to focus the trigger again after closing", async () => {
    await render(<ModalPlayful title="Edit" trigger={trigger} testID="m">Body</ModalPlayful>);
    await fireEvent.press(screen.getByRole("button", { name: "Open" }));
    await requestClose();
    expect(AccessibilityInfo.setAccessibilityFocus).toHaveBeenCalledWith(42);
  });

  it("maps size to a max width on the panel and frames it with an ink border", async () => {
    await render(<ModalPlayful title="Edit" size="lg" defaultOpen testID="m">Body</ModalPlayful>);
    expect(StyleSheet.flatten(panel().props.style).maxWidth).toBe(672);
    expect(StyleSheet.flatten(screen.getByTestId("m-frame").props.style).borderColor).toBe(color.ink);
  });

  it("accepts aria-describedby with no effect", async () => {
    await render(<ModalPlayful title="Edit" aria-describedby="x" defaultOpen testID="m">Body</ModalPlayful>);
    expect(screen.getByText("Body")).toBeTruthy();
  });
});
