import { renderHook } from "@testing-library/react-native";
import { Linking } from "react-native";
import { useLinkPress } from "./use-link-press";

let openURL: jest.SpyInstance;
beforeEach(() => {
  jest.clearAllMocks();
  openURL = jest.spyOn(Linking, "openURL").mockResolvedValue();
});
afterEach(() => jest.restoreAllMocks());

const event = {} as never;

describe("useLinkPress", () => {
  it("returns nothing when disabled", async () => {
    const { result } = await renderHook(() => useLinkPress({ href: "/x", onPress: jest.fn(), disabled: true }));
    expect(result.current).toBeUndefined();
  });

  it("calls onPress then opens the href once", async () => {
    const order: string[] = [];
    const onPress = jest.fn(() => order.push("press"));
    openURL.mockImplementation(async () => void order.push("open"));
    const { result } = await renderHook(() => useLinkPress({ href: "/x", onPress }));
    result.current?.(event);
    expect(order).toEqual(["press", "open"]);
    expect(openURL).toHaveBeenCalledTimes(1);
    expect(openURL).toHaveBeenCalledWith("/x");
  });

  it("only calls onPress when there is no href", async () => {
    const onPress = jest.fn();
    const { result } = await renderHook(() => useLinkPress({ onPress }));
    result.current?.(event);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(openURL).not.toHaveBeenCalled();
  });

  it("returns nothing without href and onPress", async () => {
    const { result } = await renderHook(() => useLinkPress({}));
    expect(result.current).toBeUndefined();
  });
});
