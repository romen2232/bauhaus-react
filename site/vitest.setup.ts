import "@testing-library/jest-dom/vitest";
import { beforeEach, vi } from "vitest";

/** Stub window.matchMedia; queries not listed resolve to `false`. */
export function mockMatchMedia(matches: Record<string, boolean>): void {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: matches[query] ?? false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

/** jsdom has no IntersectionObserver: an inert one, so lazy sections stay unloaded unless a test reveals them. */
class InertIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

beforeEach(() => {
  // Node-environment tests (the build test) have no window.
  if (typeof window === "undefined") return;
  // No test reaches the network: requests stay pending unless a test stubs its own fetch.
  vi.stubGlobal("fetch", () => new Promise<Response>(() => {}));
  mockMatchMedia({});
  Object.defineProperty(window, "IntersectionObserver", { configurable: true, writable: true, value: InertIntersectionObserver });
});
