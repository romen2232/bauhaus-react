import { useState } from "react";

export type Panel = "activity" | "sources" | "schedule" | "settings";
type Section = "home" | "stats" | "plan";

const PANELS: Record<Section, readonly Panel[]> = {
  home: ["activity", "sources", "schedule", "settings"],
  stats: ["sources", "activity"],
  plan: ["schedule", "settings"],
};
const NAV: readonly { id: Section; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "●" },
  { id: "stats", label: "Stats", icon: "■" },
  { id: "plan", label: "Plan", icon: "▲" },
];

/** The dashboard's app sections, shared by every look: which panels show, and the bottom-nav items that switch them. */
export function useSections() {
  const [section, setSection] = useState<Section>("home");
  const items = NAV.map(({ id, label, icon }) => ({
    href: `#${id}`,
    label,
    icon,
    current: section === id,
    // The demo keeps the router and the `?look=` query where they are.
    onClick: (event: { preventDefault(): void }) => {
      event.preventDefault();
      setSection(id);
    },
  }));
  return { panels: PANELS[section], items };
}
