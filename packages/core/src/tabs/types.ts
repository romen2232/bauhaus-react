import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type TabItem = { id: string; title: ReactNode; content: ReactNode; disabled?: boolean };

export type TabsOwnProps = {
  /** Accessible name of the tab list. */
  label: string;
  items: TabItem[];
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (key: string) => void;
};

/** What a tabs recipe returns. `tab` reads `on.selected` and `on.disabled`. */
export type TabsRecipe = Recipe<"root" | "list" | "tab" | "panel">;
