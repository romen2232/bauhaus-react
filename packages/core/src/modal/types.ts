import type { ReactElement, ReactNode } from "react";
import type { OverlayStateProps } from "../overlay/types.ts";
import type { Recipe } from "../recipe/types.ts";

export type ModalSize = "sm" | "md" | "lg";
export type ModalRenderApi = { close: () => void };
export type ModalSlot = ReactNode | ((api: ModalRenderApi) => ReactNode);

export type ModalOwnProps = OverlayStateProps & {
  /** The dialog heading and its accessible name. */
  title: string;
  /** Body content, or a function that receives `close`. */
  children: ModalSlot;
  /** Footer content, or a function that receives `close`. Not rendered when omitted. */
  footer?: ModalSlot;
  /** An element that opens the dialog when pressed (web: any element that accepts press events). */
  trigger?: ReactElement;
  /** Close on scrim press. Default `true`; never applies to `alertdialog`. */
  isDismissable?: boolean;
  role?: "dialog" | "alertdialog";
  /** Id of the element that describes the dialog (read after its name). Web only; native accepts it with no effect. */
  "aria-describedby"?: string;
  size?: ModalSize;
};

/** What a modal recipe returns. */
export type ModalRecipe = Recipe<"scrim" | "panel" | "header" | "title" | "body" | "footer">;
