import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type TabItem = {
  /** Unique key of the tab. This is the value used by `selectedKey`, `defaultSelectedKey` and `onSelectionChange`. */
  id: string;
  /** What the tab button shows. */
  title: ReactNode;
  /** The panel shown while this tab is selected. Only the selected panel is mounted, so state inside a panel is lost when the user switches away. */
  content: ReactNode;
  /**
   * Greys the tab out and skips it for presses and arrow keys.
   * @default false
   */
  disabled?: boolean;
};

export type TabsOwnProps = {
  /** Accessible name of the tab list. It is not shown. */
  label: string;
  /** The tabs, in display order. Each `TabItem` carries both the tab button and its panel. */
  items: TabItem[];
  /** Controlled selection: the `id` of the selected item. Pair it with `onSelectionChange`. A key that matches no item shows the first enabled tab. */
  selectedKey?: string;
  /** `id` of the tab selected at first when uncontrolled. Without it the first enabled tab is selected. */
  defaultSelectedKey?: string;
  /** Called with the `id` of the tab the user selects. */
  onSelectionChange?: (key: string) => void;
};

/** What a tabs recipe returns. `tab` reads `on.selected` and `on.disabled`. */
export type TabsRecipe = Recipe<"root" | "list" | "tab" | "panel">;
