import { color } from "@bauhaus/tokens";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { AccessibilityInfo, StyleSheet } from "react-native";
import { createToastQueue, toast } from "@bauhaus/core";
import { ToastRegionPlayful } from "./ToastRegionPlayful";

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

let screenReader = false;
const advance = async (ms: number) => act(async () => void jest.advanceTimersByTime(ms));
const setup = async (props: Partial<React.ComponentProps<typeof ToastRegionPlayful>> = {}) => {
  const q = createToastQueue();
  const utils = await render(<ToastRegionPlayful queue={q} testID="r" {...props} />);
  return { q, ...utils };
};
const show = async (q: ReturnType<typeof createToastQueue>, options: Parameters<ReturnType<typeof createToastQueue>>[0]) => act(async () => void q(options));

beforeEach(() => {
  jest.useFakeTimers();
  screenReader = false;
  jest.spyOn(AccessibilityInfo, "isScreenReaderEnabled").mockImplementation(async () => screenReader);
  jest.spyOn(AccessibilityInfo, "addEventListener").mockImplementation(() => ({ remove() {} }) as never);
  jest.spyOn(AccessibilityInfo, "announceForAccessibility").mockImplementation(() => {});
  jest.mocked(AccessibilityInfo.announceForAccessibility).mockClear();
});
afterEach(() => {
  jest.useRealTimers();
});

describe("ToastRegionPlayful", () => {
  it("renders nothing while the queue is empty and a named region once there is a toast", async () => {
    const { q } = await setup();
    expect(screen.queryByLabelText("Notifications")).toBeNull();
    await show(q, { title: "Saved" });
    expect(screen.getByLabelText("Notifications")).toBeTruthy();
  });

  it("shows title, description and action, and announces the toast once", async () => {
    const { q } = await setup();
    await show(q, { title: "Deleted", description: "Item removed", action: { label: "Undo", onAction: () => {} } });
    expect(screen.getByText("Deleted")).toBeTruthy();
    expect(screen.getByText("Item removed")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy();
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledTimes(1);
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith("Deleted. Item removed");
  });

  it("auto-closes at 5000 ms", async () => {
    const { q } = await setup();
    await show(q, { title: "Saved" });
    await advance(4999);
    expect(screen.getByText("Saved")).toBeTruthy();
    await advance(1);
    expect(screen.queryByText("Saved")).toBeNull();
  });

  it("an action toast survives 60 s, and its action runs and closes it", async () => {
    const onAction = jest.fn();
    const { q } = await setup();
    await show(q, { title: "Deleted", action: { label: "Undo", onAction } });
    await advance(60_000);
    expect(screen.getByText("Deleted")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Deleted")).toBeNull();
  });

  it("the Close button dismisses it", async () => {
    const { q } = await setup();
    await show(q, { title: "Saved" });
    await fireEvent.press(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByText("Saved")).toBeNull();
  });

  it("shows at most 3 toasts and reveals the 4th when one closes", async () => {
    const { q } = await setup();
    for (const title of ["A", "B", "C", "D"]) await show(q, { title, timeout: 60_000 });
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(3);
    await fireEvent.press(screen.getAllByRole("button", { name: "Close" })[0]!);
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(3);
  });

  it("a screen reader pauses the timers (Review Focus 1)", async () => {
    screenReader = true;
    const { q } = await setup();
    await advance(0);
    await show(q, { title: "Saved" });
    await advance(10_000);
    expect(screen.getByText("Saved")).toBeTruthy();
  });

  it("holding a finger on a toast pauses every timer until release (Review Focus 1)", async () => {
    const { q } = await setup();
    await show(q, { title: "Saved" });
    const t = screen.getByTestId("r-toast-0");
    await fireEvent(t, "pressIn");
    await advance(10_000);
    expect(screen.getByText("Saved")).toBeTruthy();
    await fireEvent(t, "pressOut");
    await advance(4999);
    expect(screen.getByText("Saved")).toBeTruthy();
    await advance(1);
    expect(screen.queryByText("Saved")).toBeNull();
  });

  it("a tap on Close (pressIn, then press unmounts the toast) does not leave timers paused for later toasts", async () => {
    const { q } = await setup();
    await show(q, { title: "First" });
    const close = screen.getByRole("button", { name: "Close" });
    await fireEvent(close, "pressIn");
    await fireEvent.press(close);
    expect(screen.queryByText("First")).toBeNull();
    await show(q, { title: "Second" });
    await advance(5000);
    expect(screen.queryByText("Second")).toBeNull();
  });

  it("a toast fired before any region mounts appears on mount and closes 5 s later (Review Focus 2)", async () => {
    const early = createToastQueue();
    early({ title: "Early" });
    await render(<ToastRegionPlayful queue={early} testID="r" />);
    expect(screen.getByText("Early")).toBeTruthy();
    await advance(4999);
    expect(screen.getByText("Early")).toBeTruthy();
    await advance(1);
    expect(screen.queryByText("Early")).toBeNull();
  });

  it("calling toast() with no region mounted does not throw (Review Focus 2)", () => {
    expect(() => toast({ title: "Nobody home" })).not.toThrow();
  });

  it("two regions on separate queues each show only their own toasts", async () => {
    const a = createToastQueue();
    const b = createToastQueue();
    await render(
      <>
        <ToastRegionPlayful queue={a} testID="a" />
        <ToastRegionPlayful queue={b} testID="b" />
      </>,
    );
    await show(a, { title: "For A" });
    expect(screen.getByText("For A")).toBeTruthy();
    expect(screen.queryByTestId("b-toast-0")).toBeNull();
  });

  it("fills with the colour, defaulting to blue, and places by insets", async () => {
    const { q } = await setup({ placement: "top", insets: { top: 44 } });
    await show(q, { title: "Hi", tone: "yellow" });
    expect(StyleSheet.flatten(screen.getByTestId("r-frame-0").props.style).backgroundColor).toBe(color.yellow);
    const region = StyleSheet.flatten(screen.getByTestId("r").props.style);
    expect(region).toMatchObject({ position: "absolute", top: 44 });
    expect(screen.getByTestId("r").props.pointerEvents).toBe("box-none");
  });

  it("falls back to blue for a tone it does not know (a Soft-only tone)", async () => {
    const { q } = await setup();
    await show(q, { title: "Hi", tone: "neutral" });
    expect(StyleSheet.flatten(screen.getByTestId("r-frame-0").props.style).backgroundColor).toBe(color.blue);
  });
});

it("renders the close button by default, inset from the end edge by the toast padding", async () => {
  const q = createToastQueue();
  await render(<ToastRegionPlayful queue={q} testID="r" />);
  await act(async () => void q({ title: "x", timeout: 60_000 }));
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  expect(StyleSheet.flatten(screen.getByTestId("r-controls-0").props.style).paddingEnd).toBe(20);
});

it("a toast with dismissible false has no close button and the queue can still close it", async () => {
  const q = createToastQueue();
  await render(<ToastRegionPlayful queue={q} testID="r" />);
  let id = "";
  await act(async () => void (id = q({ title: "Locked", dismissible: false, timeout: 60_000 })));
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(screen.queryByTestId("r-controls-0")).toBeNull();
  await act(async () => q.close(id));
  expect(screen.queryByText("Locked")).toBeNull();
});

it("a toast with dismissible false and an action keeps the inset controls with only the action", async () => {
  const q = createToastQueue();
  await render(<ToastRegionPlayful queue={q} testID="r" />);
  await act(async () => void q({ title: "Locked", dismissible: false, action: { label: "Undo", onAction: () => {} } }));
  expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(StyleSheet.flatten(screen.getByTestId("r-controls-0").props.style).paddingEnd).toBe(20);
});
