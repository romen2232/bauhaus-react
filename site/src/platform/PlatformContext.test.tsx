import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { PACKAGE_NAME, PlatformProvider, resolveInitialPlatform, usePlatform } from "./PlatformContext";

const storageWith = (value: string | null) => ({ getItem: () => value });

function wrapperAt(path: string) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <MemoryRouter initialEntries={[path]}>
        <PlatformProvider>{children}</PlatformProvider>
      </MemoryRouter>
    );
  };
}

const usePlatformAndSearch = () => {
  const { search, hash, pathname } = useLocation();
  return { ...usePlatform(), search, hash, pathname };
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("resolveInitialPlatform", () => {
  test("url beats storage", () => {
    expect(resolveInitialPlatform("?platform=native", storageWith("web"))).toBe("native");
  });

  test("storage beats default", () => {
    expect(resolveInitialPlatform("", storageWith("native"))).toBe("native");
  });

  test("defaults to web", () => {
    expect(resolveInitialPlatform("", null)).toBe("web");
  });

  test("ignores invalid values", () => {
    expect(resolveInitialPlatform("?platform=ios", storageWith("android"))).toBe("web");
  });

  test("survives storage that throws", () => {
    const throwing = {
      getItem: () => {
        throw new Error("blocked");
      },
    };
    expect(resolveInitialPlatform("", throwing)).toBe("web");
  });
});

describe("PlatformProvider", () => {
  test("names the package of each platform", () => {
    expect(PACKAGE_NAME).toEqual({ web: "bauhaus-react", native: "bauhaus-react-native" });
  });

  test("remembers the choice for the next visit", () => {
    const first = renderHook(() => usePlatform(), { wrapper: wrapperAt("/docs/components/button") });
    act(() => first.result.current.setPlatform("native"));
    expect(first.result.current.platform).toBe("native");
    first.unmount();

    const next = renderHook(() => usePlatform(), { wrapper: wrapperAt("/") });
    expect(next.result.current.platform).toBe("native");
  });

  test("opens a shared link on its platform, then drops the param once the reader switches", () => {
    const { result } = renderHook(() => usePlatformAndSearch(), { wrapper: wrapperAt("/docs?platform=native&look=soft") });
    expect(result.current.platform).toBe("native");
    act(() => result.current.setPlatform("web"));
    expect(result.current.platform).toBe("web");
    expect(result.current.search).toBe("?look=soft");
  });

  test("a shared link becomes the remembered choice", () => {
    const shared = renderHook(() => usePlatform(), { wrapper: wrapperAt("/docs?platform=native") });
    expect(shared.result.current.platform).toBe("native");
    shared.unmount();

    const next = renderHook(() => usePlatform(), { wrapper: wrapperAt("/") });
    expect(next.result.current.platform).toBe("native");
  });

  test("switching keeps the path and the hash", () => {
    const { result } = renderHook(() => usePlatformAndSearch(), {
      wrapper: wrapperAt("/docs/getting-started/install?platform=native#platform-differences"),
    });
    act(() => result.current.setPlatform("web"));
    expect(result.current.pathname).toBe("/docs/getting-started/install");
    expect(result.current.search).toBe("");
    expect(result.current.hash).toBe("#platform-differences");
  });

  test("survives storage that throws on write", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { result } = renderHook(() => usePlatform(), { wrapper: wrapperAt("/") });
    act(() => result.current.setPlatform("native"));
    expect(result.current.platform).toBe("native");
    spy.mockRestore();
  });
});
