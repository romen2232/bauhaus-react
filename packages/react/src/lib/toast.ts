"use client";
// The queue lives in core, on react-stately's DOM-free `ToastQueue`. Both public packages re-export it.
export { createToastQueue, toast } from "@bauhaus/core";
export type { ToastOptions, ToastQueueHandle } from "@bauhaus/core";
export { getQueue } from "@bauhaus/core";
export type { ToastContentValue } from "@bauhaus/core";
