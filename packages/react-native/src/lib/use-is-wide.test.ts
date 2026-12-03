import { renderHook } from "@testing-library/react-native";
import { useWindowDimensions } from "react-native";
import { useIsWide } from "./use-is-wide";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));

const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });

describe("useIsWide", () => {
  it("is false below the md breakpoint", async () => {
    width(767);
    const { result } = await renderHook(() => useIsWide());
    expect(result.current).toBe(false);
  });

  it("is true at the md breakpoint", async () => {
    width(768);
    const { result } = await renderHook(() => useIsWide());
    expect(result.current).toBe(true);
  });
});
