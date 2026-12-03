import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type CarouselOwnProps = {
  /** Accessible name of the carousel region. */
  label: string;
  /** One child per slide. */
  children: ReactNode;
  index?: number;
  /** Default 0. */
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
};

/** What a carousel recipe returns. */
export type CarouselRecipe = Recipe<"root" | "viewport" | "track" | "slide" | "controls" | "pager">;
