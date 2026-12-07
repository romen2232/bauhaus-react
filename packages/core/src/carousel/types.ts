import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type CarouselOwnProps = {
  /** Accessible name of the carousel region. */
  label: string;
  /** One child per slide. */
  children: ReactNode;
  /** Controlled 0-based index of the visible slide, clamped to the slides that exist. */
  index?: number;
  /**
   * 0-based slide shown first when uncontrolled.
   * @default 0
   */
  defaultIndex?: number;
  /** Called with the new 0-based index when the user presses previous or next, or swipes to another slide on native. */
  onIndexChange?: (index: number) => void;
};

/** What a carousel recipe returns. */
export type CarouselRecipe = Recipe<"root" | "viewport" | "track" | "slide" | "controls" | "pager">;
