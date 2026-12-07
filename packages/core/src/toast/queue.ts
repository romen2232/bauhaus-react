import type { FillColor, SoftTone } from "@bauhaus/tokens";
import { ToastQueue } from "react-stately/useToastState";

export type ToastOptions = {
  title: string;
  description?: string;
  /** Pressing it runs `onAction` and then closes the toast. A toast with an action never auto-dismisses. */
  action?: { label: string; onAction: () => void };
  /** Milliseconds before auto-dismiss. Default 5000; `0` disables auto-dismiss. Ignored when `action` is set. */
  timeout?: number;
  /**
   * Whether the toast shows a close button. Default `true`. With `false` the user cannot close it:
   * it goes away on its timeout, by pressing its action, or when you call `close(id)` on the queue.
   * A toast with an action has no timeout, and `timeout: 0` disables auto-dismiss: with `false`, a `timeout: 0`
   * toast without an action is removed only by `close(id)`.
   */
  dismissible?: boolean;
  /**
   * Accent of the toast. The queue is shared by every look, so the type is the union of both looks'
   * values and each region reads only its own:
   * - Playful reads a `FillColor` as the fill; a Soft-only value (`"neutral"`) falls back to blue.
   * - Soft reads a `SoftTone` as the dot colour; a Playful-only colour (`"pink"`, `"navy"`...) falls back to `"neutral"`.
   * - Swiss ignores it.
   * `"red"`, `"yellow"` and `"blue"` mean the same in Playful and Soft.
   */
  tone?: FillColor | SoftTone;
};

/** What the queue stores per toast (the timeout lives on the queue entry). Internal. */
export type ToastContentValue = Omit<ToastOptions, "timeout">;

/** Opaque handle: call it to show a toast, `close(id)` to remove one. Pass it to a `ToastRegion*` as `queue`. */
export type ToastQueueHandle = ((options: ToastOptions) => string) & { close(id: string): void };

const DEFAULT_TIMEOUT = 5000;
const MAX_VISIBLE_TOASTS = 3;

const queues = new WeakMap<ToastQueueHandle, ToastQueue<ToastContentValue>>();

/** Creates an independent toast queue, for a region that should show only its own toasts. */
export function createToastQueue(): ToastQueueHandle {
  const queue = new ToastQueue<ToastContentValue>({ maxVisibleToasts: MAX_VISIBLE_TOASTS });
  const handle = ((options: ToastOptions): string => {
    const { title, description, action, tone, timeout, dismissible = true } = options;
    // WCAG 2.2.1: a toast with an action must not disappear on its own.
    const effectiveTimeout = action ? undefined : (timeout ?? DEFAULT_TIMEOUT);
    return queue.add({ title, description, action, tone, dismissible }, { timeout: effectiveTimeout });
  }) as ToastQueueHandle;
  handle.close = (id: string) => queue.close(id);
  queues.set(handle, queue);
  return handle;
}

/** The default shared queue, rendered by a `ToastRegion*` with no `queue` prop. */
export const toast: ToastQueueHandle = createToastQueue();

/** Internal: the react-stately queue behind a handle. Not exported from the packages. */
export function getQueue(handle: ToastQueueHandle): ToastQueue<ToastContentValue> {
  const queue = queues.get(handle);
  if (!queue) throw new Error("Unknown toast queue: create it with createToastQueue().");
  return queue;
}
