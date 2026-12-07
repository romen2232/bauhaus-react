import { modalPlayfulRecipe, modalSoftRecipe, modalSwissRecipe, toastPlayfulRecipe, toastSoftRecipe, toastSwissRecipe } from "@bauhaus/core";
import type { ModalRecipe, ToastRecipe } from "@bauhaus/core";
import { toClassName } from "../adapter/to-class-name.js";
import { cn } from "./cn.js";
import { SWISS_DISPLAY, SWISS_RAC_FOCUS } from "./styles.js";

export type OverlayLook = "playful" | "soft" | "swiss";

export type ModalClassSet = {
  scrim: string;
  panel: string;
  header: string;
  title: string;
  body: string;
  footer: string;
  motion: string;
};

export type ToastClassSet = {
  toast: string;
  content: string;
  title: string;
  description: string;
  action: string;
  controls: string;
  close: string;
  motion: string;
};

// Motion rides on React Aria's `data-entering` / `data-exiting` (present on both ModalOverlay and Modal).
const PLAYFUL_MOTION =
  "motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:ease-out motion-safe:data-[entering]:-translate-y-3 motion-safe:data-[entering]:opacity-0 motion-safe:data-[exiting]:opacity-0";
const SOFT_MOTION =
  "motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:data-[entering]:translate-y-2 motion-safe:data-[entering]:opacity-0 motion-safe:data-[exiting]:opacity-0";
const SWISS_WIPE =
  "motion-safe:transition-[clip-path,opacity] motion-safe:duration-200 motion-safe:ease-out motion-safe:data-[entering]:[clip-path:inset(0_0_100%_0)] motion-safe:data-[exiting]:opacity-0";

// Toasts enter with `starting:` (CSS @starting-style) and have no exit animation: React Aria unmounts a closed toast immediately.
const PLAYFUL_TOAST_MOTION =
  "motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:ease-out motion-safe:starting:opacity-0 motion-safe:starting:-translate-y-3";
const SOFT_TOAST_MOTION =
  "motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:opacity-0 motion-safe:starting:translate-y-2";
const SWISS_TOAST_WIPE =
  "motion-safe:transition-[clip-path] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:[clip-path:inset(0_0_100%_0)]";

// Focus ring for controls inside a toast: it follows the toast's own text colour (Playful) or `paper` (Soft).
const RING_BASE =
  "outline-hidden data-[focus-visible]:outline-solid data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2";
const PLAYFUL_TOAST_RING = `${RING_BASE} data-[focus-visible]:outline-current`;
const SOFT_TOAST_RING = `${RING_BASE} data-[focus-visible]:outline-bh-paper`;

// Focus ring for the scrolling modal body (a plain focusable div). Inset so the panel never clips it.
const BODY_FOCUS =
  "outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-bh-ink";

/** The slots of a modal recipe as classes, with the web-only body focus ring and motion appended. */
const modalClasses = (r: ModalRecipe, motion: string): ModalClassSet => ({
  scrim: toClassName(r.scrim),
  panel: toClassName(r.panel),
  header: toClassName(r.header),
  title: toClassName(r.title),
  body: cn(toClassName(r.body), BODY_FOCUS),
  footer: toClassName(r.footer),
  motion,
});

/** Modal class maps, one per look, from the core recipes. Static literals only. */
export const MODAL_CLASSES: Record<OverlayLook, ModalClassSet> = {
  playful: modalClasses(modalPlayfulRecipe(), PLAYFUL_MOTION),
  soft: modalClasses(modalSoftRecipe(), SOFT_MOTION),
  swiss: modalClasses(modalSwissRecipe(), SWISS_WIPE),
};

/** The toast slots of a recipe as classes, with the web-only focus rings and motion appended. */
const toastClasses = (r: ToastRecipe, ring: string, motion: string): ToastClassSet => ({
  toast: toClassName(r.toast),
  content: toClassName(r.content),
  title: toClassName(r.title),
  description: toClassName(r.description),
  action: cn(ring, toClassName(r.action)),
  controls: toClassName(r.controls),
  close: cn(ring, toClassName(r.close)),
  motion,
});

/** Toast class maps, one per look, from the core recipes (Playful at its default fill). Static literals only; the Playful fill comes from the recipe's `color`. */
export const TOAST_CLASSES: Record<OverlayLook, ToastClassSet> = {
  playful: toastClasses(toastPlayfulRecipe({ tone: "blue" }), PLAYFUL_TOAST_RING, PLAYFUL_TOAST_MOTION),
  soft: toastClasses(toastSoftRecipe({ tone: "neutral" }), SOFT_TOAST_RING, SOFT_TOAST_MOTION),
  swiss: toastClasses(toastSwissRecipe(), SWISS_RAC_FOCUS, SWISS_TOAST_WIPE),
};
