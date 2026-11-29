import { CalendarDate } from "@internationalized/date";
import type { TableColumn } from "bauhaus-react";

/** Content shared by every look of a screen: switching the look re-skins the same screen. */

export const PORTFOLIO = {
  brand: "Studio Modulo",
  meta: ["Portfolio", "Est. 2019", "Open for projects"],
  action: "Contact",
  label: "Selected work",
  heading: "Shapes that carry a brand",
  projects: [
    { initial: "M", title: "Modulo", description: "Identity for a modular furniture maker.", tag: "Brand" },
    { initial: "O", title: "OffMenu", description: "A booking app for pop-up kitchens.", tag: "Product" },
  ],
} as const;

export const ARTICLE = {
  marker: "A",
  label: "Essay",
  heading: "The grid is a promise to the reader",
  intro:
    "A page ruled into cells tells you where to look before you read a word. Colour arrives as a field, type as structure, and nothing is there to decorate.",
  quote: "The grid system is an aid, not a guarantee.",
  cite: "Josef Müller-Brockmann",
  outline: ["01 Grid", "02 Type", "03 Colour", "04 Reduction"],
  tabsLabel: "Article parts",
  contentsTitle: "Contents",
  contentsLabel: "Article contents",
  notesTitle: "Notes",
  notes: "Set in a single grotesk, one accent colour.",
} as const;

export type Chapter = { id: string; name: string; pages: number; status: string };

export const CHAPTERS: Chapter[] = [
  { id: "a", name: "Grid systems", pages: 42, status: "Published" },
  { id: "b", name: "Type as structure", pages: 28, status: "Published" },
  { id: "c", name: "Colour fields", pages: 17, status: "Draft" },
];

export const CHAPTER_COLUMNS: TableColumn<Chapter>[] = [
  { id: "name", label: "Chapter", isRowHeader: true },
  { id: "pages", label: "Pages", align: "end" },
  { id: "status", label: "Status" },
];

export const DASHBOARD = {
  activity: { header: "Activity", title: "Sessions this week", highlight: "Thu" },
  week: [
    { label: "Mon", value: 12 },
    { label: "Tue", value: 18 },
    { label: "Wed", value: 15 },
    { label: "Thu", value: 26 },
    { label: "Fri", value: 22 },
  ],
  sources: { header: "Sources", title: "Traffic sources", highlight: "Direct" },
  traffic: [
    { label: "Direct", value: 48 },
    { label: "Search", value: 32 },
    { label: "Social", value: 20 },
  ],
  schedule: {
    header: "Schedule",
    label: "Pick a day",
    start: new CalendarDate(2026, 11, 16),
    selected: new CalendarDate(2026, 11, 18),
    days: 7,
  },
  settings: { header: "Settings", label: "Weekly digest" },
  navLabel: "App sections",
  nav: [
    { href: "#home", label: "Home", icon: "●", current: true },
    { href: "#stats", label: "Stats", icon: "■" },
    { href: "#plan", label: "Plan", icon: "▲" },
  ],
} as const;
