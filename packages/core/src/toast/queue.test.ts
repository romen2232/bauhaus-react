import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createToastQueue, getQueue, toast, type ToastQueueHandle } from "./queue.ts";

// The queue starts a toast's timer when its <Toast> mounts, and a region pauses/resumes it.
// There is no region here, so `resumeAll()` stands in for "a region is mounted".
// Real mounted-timer behaviour is covered in ToastBase.test.tsx.
const visible = (h: ToastQueueHandle) => getQueue(h).visibleToasts;
const mount = (h: ToastQueueHandle) => getQueue(h).resumeAll();

let h: ToastQueueHandle;
beforeEach(() => {
  vi.useFakeTimers();
  h = createToastQueue();
});
afterEach(() => {
  vi.useRealTimers();
});

it("returns an id and shows the toast", () => {
  const id = h({ title: "Saved" });
  expect(typeof id).toBe("string");
  expect(visible(h).map((t) => t.key)).toContain(id);
  expect(visible(h)[0]?.content).toMatchObject({ title: "Saved" });
});

it("auto-dismisses at 5000ms by default", () => {
  h({ title: "Saved" });
  mount(h);
  vi.advanceTimersByTime(4999);
  expect(visible(h)).toHaveLength(1);
  vi.advanceTimersByTime(1);
  expect(visible(h)).toHaveLength(0);
});

it("honours a custom timeout", () => {
  h({ title: "Quick", timeout: 1000 });
  mount(h);
  vi.advanceTimersByTime(999);
  expect(visible(h)).toHaveLength(1);
  vi.advanceTimersByTime(1);
  expect(visible(h)).toHaveLength(0);
});

it("a toast with an action never auto-dismisses, even with a timeout", () => {
  h({ title: "Undo?", action: { label: "Undo", onAction() {} }, timeout: 1000 });
  mount(h);
  vi.advanceTimersByTime(60_000);
  expect(visible(h)).toHaveLength(1);
});

it("toast.close removes by id", () => {
  const a = h({ title: "A" });
  const b = h({ title: "B" });
  h.close(a);
  expect(visible(h).map((t) => t.key)).toEqual([b]);
});

it("close with an unknown id is a no-op", () => {
  h({ title: "A" });
  expect(() => h.close("nope")).not.toThrow();
  expect(visible(h)).toHaveLength(1);
});

it("shows at most 3 and queues the rest, revealing one when a visible toast closes", () => {
  const ids = ["A", "B", "C", "D"].map((title) => h({ title, timeout: 60_000 }));
  expect(visible(h)).toHaveLength(3);
  const shown = visible(h).map((t) => t.key);
  const hidden = ids.find((id) => !shown.includes(id))!;
  h.close(shown[0] as string);
  expect(visible(h)).toHaveLength(3);
  expect(visible(h).map((t) => t.key)).toContain(hidden);
});

it("createToastQueue handles are independent of each other and of the default toast", () => {
  const other = createToastQueue();
  const id = h({ title: "Mine" });
  expect(visible(other)).toHaveLength(0);
  expect(visible(toast)).toHaveLength(0);
  other.close(id);
  expect(visible(h)).toHaveLength(1);
  const sharedId = toast({ title: "Shared" });
  expect(visible(toast).map((t) => t.key)).toEqual([sharedId]);
  expect(visible(h)).toHaveLength(1);
  toast.close(sharedId);
});

it("stores tone, description and action as content but not the timeout", () => {
  const action = { label: "Undo", onAction() {} };
  h({ title: "T", description: "D", action, tone: "blue", timeout: 10 });
  expect(visible(h)[0]?.content).toEqual({ title: "T", description: "D", action, tone: "blue", dismissible: true });
});

it("getQueue rejects a foreign function", () => {
  expect(() => getQueue((() => "x") as unknown as ToastQueueHandle)).toThrow();
});

it("a toast added at module load, before any subscriber, is visible once one attaches and still times out (Review Focus 2)", () => {
  const early = createToastQueue();
  early({ title: "Early" });
  const queue = getQueue(early);
  let seen: string[] = [];
  const unsubscribe = queue.subscribe(() => {
    seen = queue.visibleToasts.map((t) => (t.content as { title: string }).title);
  });
  expect(queue.visibleToasts.map((t) => t.content.title)).toEqual(["Early"]);
  // A region mounting starts the timer (what useToast does on mount).
  queue.visibleToasts[0]?.timer?.reset(queue.visibleToasts[0].timeout ?? 0);
  vi.advanceTimersByTime(4999);
  expect(queue.visibleToasts).toHaveLength(1);
  vi.advanceTimersByTime(1);
  expect(queue.visibleToasts).toHaveLength(0);
  expect(seen).toEqual([]);
  unsubscribe();
});

it("stores dismissible on the toast, defaulting to true", () => {
  const q = createToastQueue();
  q({ title: "Default" });
  q({ title: "Locked", dismissible: false });
  const contents = getQueue(q).visibleToasts.map((t) => [t.content.title, t.content.dismissible]);
  expect(contents).toEqual(expect.arrayContaining([["Default", true], ["Locked", false]]));
});

it("timeout 0 gives the toast no timer, so only close(id) removes it", () => {
  const q = createToastQueue();
  const id = q({ title: "Sticky", dismissible: false, timeout: 0 });
  expect(getQueue(q).visibleToasts[0]?.timer).toBeUndefined();
  q.close(id);
  expect(getQueue(q).visibleToasts).toHaveLength(0);
});
