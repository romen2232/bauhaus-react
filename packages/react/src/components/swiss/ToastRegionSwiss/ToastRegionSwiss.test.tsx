import { createRef } from "react";
import { act, render, screen } from "@testing-library/react";
import { createToastQueue } from "../../../lib/toast";
import { ToastRegionSwiss } from "./ToastRegionSwiss";

const setup = (props: Partial<Parameters<typeof ToastRegionSwiss>[0]> = {}) => {
  const q = createToastQueue();
  render(<ToastRegionSwiss queue={q} {...props} />);
  return q;
};
const toastEl = () => screen.getByRole("alertdialog");

it("shows a paper-white toast with a 2px ink top rule and a 1px rule frame", () => {
  const q = setup();
  act(() => {
    q({ title: "Saved" });
  });
  expect(screen.getByRole("region", { name: "Notifications" })).toBeInTheDocument();
  expect(toastEl()).toHaveClass("bg-bh-paper-white", "text-bh-ink", "border-t-2", "border-t-bh-ink", "border-x", "border-b", "border-bh-rule");
});

it("the action is underlined text, not a filled button", () => {
  const q = setup();
  act(() => {
    q({ title: "x", action: { label: "Undo", onAction: () => {} } });
  });
  const action = screen.getByRole("button", { name: "Undo" });
  expect(action).toHaveClass("underline");
  expect(action.className).not.toMatch(/(^|\s)bg-bh-/);
});

it("ignores tone", () => {
  const q = setup();
  act(() => {
    q({ title: "x", tone: "blue" });
  });
  expect(document.body.innerHTML).not.toMatch(/bh-(red|blue|yellow)/);
  expect(toastEl().querySelector("span.size-2")).toBeNull();
});

it("uses the Swiss focus ring on action and close", () => {
  const q = setup();
  act(() => {
    q({ title: "x", action: { label: "Undo", onAction: () => {} } });
  });
  for (const name of ["Undo", "Close"]) {
    expect(screen.getByRole("button", { name })).toHaveClass("data-[focus-visible]:outline-solid", "data-[focus-visible]:outline-bh-ink");
  }
});

it("has no radius, shadow or translate, and no accent", () => {
  const q = setup();
  act(() => {
    q({ title: "x", action: { label: "Undo", onAction: () => {} } });
  });
  expect(document.body.innerHTML).not.toMatch(/(^|[\s"])(rounded|shadow|-?translate|bh-accent)/);
});

it("enters with a clip-path wipe, motion-safe, and has no exit animation", () => {
  const q = setup();
  act(() => {
    q({ title: "x" });
  });
  expect(toastEl()).toHaveClass("motion-safe:starting:[clip-path:inset(0_0_100%_0)]");
  expect(toastEl().className).not.toMatch(/data-\[(entering|exiting)\]/);
});

it("forwards className and ref to the region", () => {
  const ref = createRef<HTMLDivElement>();
  const q = setup({ className: "extra", ref });
  act(() => {
    q({ title: "x" });
  });
  const region = screen.getByRole("region");
  expect(region).toHaveClass("extra");
  expect(ref.current).toBe(region);
});

it("renders the close button by default, inset from the end edge by the toast padding", () => {
  const q = setup();
  act(() => {
    q({ title: "x" });
  });
  expect(screen.getByRole("button", { name: "Close" }).parentElement).toHaveClass("pe-5");
});

it("a toast with dismissible false has no close button and the queue can still close it", () => {
  const q = setup();
  let id = "";
  act(() => {
    id = q({ title: "Locked", dismissible: false, action: { label: "Undo", onAction: () => {} } });
  });
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(screen.getByRole("button", { name: "Undo" }).parentElement).toHaveClass("pe-5");
  act(() => q.close(id));
  expect(screen.queryByRole("alertdialog")).toBeNull();
});

it("a toast with dismissible false and no action renders no buttons and still auto-dismisses", () => {
  vi.useFakeTimers();
  try {
    const q = setup();
    act(() => {
      q({ title: "x", dismissible: false, timeout: 1000 });
    });
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    act(() => void vi.advanceTimersByTime(1000));
    expect(screen.queryByRole("alertdialog")).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});
