import type { Recipe } from "../recipe/types.ts";
import type { ToastQueueHandle } from "./queue.ts";

export type ToastPlacement = "bottom-end" | "bottom" | "top-end" | "top";

export type ToastRegionOwnProps = {
  /**
   * The queue to render. Default: the shared `toast` queue.
   * @default toast
   */
  queue?: ToastQueueHandle;
  /**
   * Corner or edge of the screen where toasts stack.
   * @default "bottom-end"
   */
  placement?: ToastPlacement;
  /**
   * The region's accessible name.
   * @default "Notifications"
   */
  "aria-label"?: string;
};

/** What a toast recipe returns, for one toast. */
export type ToastRecipe = Recipe<"toast" | "content" | "title" | "description" | "action" | "controls" | "close" | "marker">;
