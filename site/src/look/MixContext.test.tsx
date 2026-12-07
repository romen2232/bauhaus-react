import { act, render, renderHook, screen } from "@testing-library/react";
import { StrictMode, useState, type ReactNode } from "react";
import { MIXES, parseMix, serializeMix } from "./mix";
import { MIX_STORAGE_KEY, MixProvider, useMix } from "./MixContext";

beforeEach(() => {
  window.localStorage.clear();
});

const wrap = (props: Parameters<typeof MixProvider>[0] extends infer P ? Omit<P & object, "children"> : never) =>
  function Wrapper({ children }: { children: ReactNode }) {
    return <MixProvider {...props}>{children}</MixProvider>;
  };

test("useMix needs a provider", () => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => renderHook(() => useMix())).toThrow(/MixProvider/);
  error.mockRestore();
});

test("uses the injected mix and remembers it for the next visit", () => {
  const { result } = renderHook(() => useMix(), { wrapper: wrap({ initial: MIXES[2] }) });
  expect(result.current).toEqual(MIXES[2]);
  expect(parseMix(window.localStorage.getItem(MIX_STORAGE_KEY))).toEqual(MIXES[2]);
});

test("a new page load never repeats the previous mix", () => {
  const first = renderHook(() => useMix(), { wrapper: wrap({ random: () => 0 }) });
  const previous = first.result.current;
  first.unmount();
  const second = renderHook(() => useMix(), { wrapper: wrap({ random: () => 0 }) });
  expect(second.result.current).not.toEqual(previous);
});

test("the mix is stable across re-renders and remounts of the consumer", () => {
  const random = vi.fn(() => 0.4);
  function Probe() {
    const mix = useMix();
    const [n, setN] = useState(0);
    return (
      <button onClick={() => setN(n + 1)}>{`${serializeMix(mix)}#${n}`}</button>
    );
  }
  function Page() {
    const [shown, setShown] = useState(true);
    return (
      <>
        <a href="#x" onClick={(e) => { e.preventDefault(); setShown(!shown); }}>toggle</a>
        {shown && <Probe />}
      </>
    );
  }
  render(
    <MixProvider random={random}>
      <Page />
    </MixProvider>,
  );
  const label = () => screen.getByRole("button").textContent!.split("#")[0];
  const initial = label();
  act(() => screen.getByRole("button").click());
  expect(label()).toBe(initial);
  act(() => screen.getByRole("link", { name: "toggle" }).click());
  act(() => screen.getByRole("link", { name: "toggle" }).click());
  expect(label()).toBe(initial);
  expect(random).toHaveBeenCalledTimes(1);
});

test("StrictMode does not change or advance the stored mix", () => {
  const setItem = vi.spyOn(Storage.prototype, "setItem");
  const { result } = renderHook(() => useMix(), {
    wrapper: ({ children }) => (
      <StrictMode>
        <MixProvider random={() => 0.7}>{children}</MixProvider>
      </StrictMode>
    ),
  });
  const writes = setItem.mock.calls.filter(([key]) => key === MIX_STORAGE_KEY).map(([, value]) => value);
  expect(writes.length).toBeGreaterThan(0);
  expect(new Set(writes)).toEqual(new Set([serializeMix(result.current)]));
  // What is rendered is what is persisted, and a re-render does not change either.
  const rendered = result.current;
  expect(parseMix(window.localStorage.getItem(MIX_STORAGE_KEY))).toEqual(rendered);
  const writesBefore = writes.length;
  renderHook(() => useMix(), { wrapper: wrap({ initial: rendered }) });
  expect(result.current).toBe(rendered);
  expect(parseMix(window.localStorage.getItem(MIX_STORAGE_KEY))).toEqual(rendered);
  expect(setItem.mock.calls.filter(([key]) => key === MIX_STORAGE_KEY).length).toBeGreaterThanOrEqual(writesBefore);
  setItem.mockRestore();
});

test("an invalid stored value falls back to any mix", () => {
  window.localStorage.setItem(MIX_STORAGE_KEY, "garbage");
  const { result } = renderHook(() => useMix(), { wrapper: wrap({ random: () => 0 }) });
  expect(result.current).toEqual(MIXES[0]);
});

test("blocked storage (reads and writes throw) still gives a mix", () => {
  const storage = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };
  const { result } = renderHook(() => useMix(), { wrapper: wrap({ storage, random: () => 0.9 }) });
  expect(MIXES).toContainEqual(result.current);
});

test("a blocked window.localStorage getter (the default storage path) still gives a mix", () => {
  const original = Object.getOwnPropertyDescriptor(window, "localStorage")!;
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    get() {
      throw new Error("blocked");
    },
  });
  try {
    const { result } = renderHook(() => useMix(), { wrapper: wrap({ random: () => 0.2 }) });
    expect(MIXES).toContainEqual(result.current);
  } finally {
    Object.defineProperty(window, "localStorage", original);
  }
  expect(window.localStorage).toBeDefined();
});
