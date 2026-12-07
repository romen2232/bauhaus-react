import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../../look/LookContext";
import { PlatformProvider } from "../../platform/PlatformContext";
import { NativeShowcase, type PhonesModule } from "./NativeShowcase";

/** IntersectionObserver stub: `reveal()` reports every observed element as on screen. */
function stubIntersection() {
  const observed = new Set<{ callback: IntersectionObserverCallback; target: Element }>();
  class Stub {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) {
      observed.add({ callback: this.callback, target });
    }
    disconnect() {
      for (const o of observed) if (o.callback === this.callback) observed.delete(o);
    }
    unobserve() {}
    takeRecords() {
      return [];
    }
  }
  vi.stubGlobal("IntersectionObserver", Stub);
  return {
    reveal: () =>
      act(() => {
        for (const { callback, target } of [...observed])
          callback([{ isIntersecting: true, target } as IntersectionObserverEntry], {} as IntersectionObserver);
      }),
  };
}

function renderShowcase(search = "", load?: () => Promise<PhonesModule>) {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <LookProvider>
        <PlatformProvider>
          <NativeShowcase load={load} />
        </PlatformProvider>
      </LookProvider>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("introduces bauhaus-react-native with its install command", () => {
  stubIntersection();
  renderShowcase();
  const section = screen.getByRole("region", { name: "On React Native" });
  expect(within(section).getByText("npm install bauhaus-react-native")).toBeInTheDocument();
  expect(within(section).getByText(/rendered with bauhaus-react-native through react-native-web/i)).toBeInTheDocument();
});

test("loads the native previews only once the section nears the screen", async () => {
  const { reveal } = stubIntersection();
  const load = vi.fn(async () => ({ default: () => <p>phones</p> }));
  renderShowcase("", load);
  expect(load).not.toHaveBeenCalled();
  expect(screen.getByTestId("native-placeholder")).toBeInTheDocument();
  reveal();
  expect(await screen.findByText("phones")).toBeInTheDocument();
  expect(load).toHaveBeenCalledTimes(1);
});

test("without IntersectionObserver it loads straight away", async () => {
  vi.stubGlobal("IntersectionObserver", undefined);
  renderShowcase("", async () => ({ default: () => <p>phones</p> }));
  expect(await screen.findByText("phones")).toBeInTheDocument();
});

test("the link to the native docs switches the docs to bauhaus-react-native", async () => {
  stubIntersection();
  renderShowcase();
  await userEvent.click(screen.getByRole("link", { name: "Read the React Native docs" }));
  expect(window.localStorage.getItem("bauhaus-react:platform")).toBe("native");
});

describe("the real native previews", () => {
  // The first load transforms the React Native libraries, which is slow on a cold cache.
  const LOAD_TIMEOUT = 30_000;
  const TEST_TIMEOUT = 40_000;
  const phones = () => screen.getAllByTestId("native-phone");

  test("render bauhaus-react-native components, one phone per look in Mix", async () => {
    const { reveal } = stubIntersection();
    renderShowcase();
    reveal();
    await waitFor(() => expect(phones()).toHaveLength(3), { timeout: LOAD_TIMEOUT });
    expect(phones().map((p) => p.getAttribute("data-look"))).toEqual(["playful", "swiss", "soft"]);
    expect(within(phones()[0]!).getByText("Book a table")).toBeInTheDocument();
  }, TEST_TIMEOUT);

  test("a single look shows one phone in that look", async () => {
    const { reveal } = stubIntersection();
    renderShowcase("?look=soft");
    reveal();
    await waitFor(() => expect(phones()).toHaveLength(1), { timeout: LOAD_TIMEOUT });
    expect(phones()[0]).toHaveAttribute("data-look", "soft");
  }, TEST_TIMEOUT);

  test("the native switch responds to a press", async () => {
    const { reveal } = stubIntersection();
    renderShowcase("?look=swiss");
    reveal();
    const toggle = await screen.findByRole("switch", { name: "Notifications" }, { timeout: LOAD_TIMEOUT });
    const before = toggle.getAttribute("aria-checked");
    await userEvent.click(toggle);
    await waitFor(() => expect(toggle.getAttribute("aria-checked")).not.toBe(before));
  }, TEST_TIMEOUT);
});
