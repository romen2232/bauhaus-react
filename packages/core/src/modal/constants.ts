import type { ModalRenderApi, ModalSize, ModalSlot } from "./types.ts";

/** Panel max width per size: Tailwind `max-w-sm`, `-lg`, `-2xl`. */
export const MODAL_MAX_W: Record<ModalSize, "sm" | "lg" | "2xl"> = { sm: "sm", md: "lg", lg: "2xl" };

/** Resolves a slot that is either content or a function of the modal's `close`. */
export const renderSlot = (slot: ModalSlot, api: ModalRenderApi) => (typeof slot === "function" ? slot(api) : slot);

/** Whether a press on the scrim closes the dialog. An `alertdialog` never closes that way. */
export const scrimCloses = (role: "dialog" | "alertdialog", isDismissable: boolean): boolean => role !== "alertdialog" && isDismissable;
