import { fireEvent, render, screen } from "@testing-library/react-native";
import { AccessibilityInfo, Text } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { CarouselPlayful } from "./CarouselPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const slides = [<Text key="1">One</Text>, <Text key="2">Two</Text>, <Text key="3">Three</Text>];
const layout = async (width = 300) => fireEvent(screen.getByTestId("c-viewport"), "layout", { nativeEvent: { layout: { width, height: 100, x: 0, y: 0 } } });
const hiddenSlide = (i: number) => screen.getByTestId(`c-slide-${i}`, { includeHiddenElements: true }).props.accessibilityElementsHidden;

beforeEach(() => {
  jest.mocked(useReducedMotion).mockReturnValue(false);
  jest.spyOn(AccessibilityInfo, "announceForAccessibility").mockImplementation(() => {});
  jest.mocked(AccessibilityInfo.announceForAccessibility).mockClear();
});

describe("CarouselPlayful", () => {
  it("is a named region with Previous disabled at the start", async () => {
    await render(<CarouselPlayful label="Gallery" testID="c">{slides}</CarouselPlayful>);
    expect(screen.getByLabelText("Gallery")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Previous slide" }).props.accessibilityState.disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Next slide" }).props.accessibilityState.disabled).toBe(false);
  });

  it("Next reports the index and announces the slide", async () => {
    const onIndexChange = jest.fn();
    await render(<CarouselPlayful label="Gallery" testID="c" onIndexChange={onIndexChange}>{slides}</CarouselPlayful>);
    await fireEvent.press(screen.getByRole("button", { name: "Next slide" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith("Slide 2 of 3");
  });

  it("a momentum scroll to the third page reports index 2", async () => {
    const onIndexChange = jest.fn();
    await render(<CarouselPlayful label="Gallery" testID="c" onIndexChange={onIndexChange}>{slides}</CarouselPlayful>);
    await layout(300);
    await fireEvent(screen.getByTestId("c-viewport"), "momentumScrollEnd", { nativeEvent: { contentOffset: { x: 600, y: 0 } } });
    expect(onIndexChange).toHaveBeenCalledWith(2);
    expect(AccessibilityInfo.announceForAccessibility).not.toHaveBeenCalled();
  });

  it("hides the off-screen slides from screen readers", async () => {
    await render(<CarouselPlayful label="Gallery" testID="c" defaultIndex={1}>{slides}</CarouselPlayful>);
    expect([0, 1, 2].map(hiddenSlide)).toEqual([true, undefined, true]);
  });

  it("a prop change to index does not announce", async () => {
    const ui = (index: number) => <CarouselPlayful label="Gallery" testID="c" index={index}>{slides}</CarouselPlayful>;
    await render(ui(0));
    await screen.rerender(ui(2));
    expect(AccessibilityInfo.announceForAccessibility).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Next slide" }).props.accessibilityState.disabled).toBe(true);
  });

  it("clamps an out-of-range index to the last slide (Review Focus 4)", async () => {
    await render(<CarouselPlayful label="Gallery" testID="c" index={9}>{slides}</CarouselPlayful>);
    expect([0, 1, 2].map(hiddenSlide)).toEqual([true, true, undefined]);
    expect(screen.getByRole("button", { name: "Next slide" }).props.accessibilityState.disabled).toBe(true);
    expect(screen.getByText("03 / 03", { includeHiddenElements: true })).toBeTruthy();
  });

  it("handles a single slide", async () => {
    await render(<CarouselPlayful label="Gallery" testID="c"><Text>Only</Text></CarouselPlayful>);
    expect(screen.getByRole("button", { name: "Previous slide" }).props.accessibilityState.disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Next slide" }).props.accessibilityState.disabled).toBe(true);
  });
});
