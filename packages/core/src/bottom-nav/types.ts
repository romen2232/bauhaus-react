import type { ReactNode } from "react";

export type BottomNavItem = { href: string; label: string; icon: ReactNode; current?: boolean };

export type BottomNavOwnProps = {
  /** Accessible name of the navigation landmark. */
  label: string;
  items: BottomNavItem[];
  /** Show text labels; otherwise they stay available to screen readers only. */
  showLabels?: boolean;
};
