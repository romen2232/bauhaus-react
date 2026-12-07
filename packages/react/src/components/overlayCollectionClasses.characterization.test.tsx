import { CalendarDate } from "@internationalized/date";
import { act, render } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { createToastQueue } from "../lib/toast.js";
import type { FillColor, SoftTone } from "../lib/palette.js";
import { classTree } from "../test/class-snapshot.js";
import { TabsPlayful } from "./playful/TabsPlayful/TabsPlayful.js";
import { DateStripPlayful } from "./playful/DateStripPlayful/DateStripPlayful.js";
import { CarouselPlayful } from "./playful/CarouselPlayful/CarouselPlayful.js";
import { ModalPlayful } from "./playful/ModalPlayful/ModalPlayful.js";
import { MenuOverlayPlayful } from "./playful/MenuOverlayPlayful/MenuOverlayPlayful.js";
import { ToastRegionPlayful } from "./playful/ToastRegionPlayful/ToastRegionPlayful.js";
import { TablePlayful } from "./playful/TablePlayful/TablePlayful.js";
import { TabsSoft } from "./soft/TabsSoft/TabsSoft.js";
import { DateStripSoft } from "./soft/DateStripSoft/DateStripSoft.js";
import { CarouselSoft } from "./soft/CarouselSoft/CarouselSoft.js";
import { ModalSoft } from "./soft/ModalSoft/ModalSoft.js";
import { MenuOverlaySoft } from "./soft/MenuOverlaySoft/MenuOverlaySoft.js";
import { ToastRegionSoft } from "./soft/ToastRegionSoft/ToastRegionSoft.js";
import { TableSoft } from "./soft/TableSoft/TableSoft.js";
import { TabsSwiss } from "./swiss/TabsSwiss/TabsSwiss.js";
import { DateStripSwiss } from "./swiss/DateStripSwiss/DateStripSwiss.js";
import { CarouselSwiss } from "./swiss/CarouselSwiss/CarouselSwiss.js";
import { ModalSwiss } from "./swiss/ModalSwiss/ModalSwiss.js";
import { MenuOverlaySwiss } from "./swiss/MenuOverlaySwiss/MenuOverlaySwiss.js";
import { ToastRegionSwiss } from "./swiss/ToastRegionSwiss/ToastRegionSwiss.js";
import { TableSwiss } from "./swiss/TableSwiss/TableSwiss.js";

// Safety net for the 0.8 overlays and collections work: every element's class set must not change.
// The whole document body is snapshotted so portaled overlays are included.
const FILLS: FillColor[] = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"];
const TONES: SoftTone[] = ["red", "yellow", "blue", "neutral"];
const LOOKS = ["Playful", "Soft", "Swiss"] as const;
type Look = (typeof LOOKS)[number];

type Case = [string, () => ReactElement];
const run = (title: string, cases: Case[]) =>
  describe(`web ${title} class output (characterization)`, () => {
    it.each(cases)("%s", (_name, make) => {
      render(make());
      expect(classTree(document.body)).toMatchSnapshot();
    });
  });

const Tabs = { Playful: TabsPlayful, Soft: TabsSoft, Swiss: TabsSwiss };
const DateStrip = { Playful: DateStripPlayful, Soft: DateStripSoft, Swiss: DateStripSwiss };
const Carousel = { Playful: CarouselPlayful, Soft: CarouselSoft, Swiss: CarouselSwiss };
const Modal = { Playful: ModalPlayful, Soft: ModalSoft, Swiss: ModalSwiss };
const MenuOverlay = { Playful: MenuOverlayPlayful, Soft: MenuOverlaySoft, Swiss: MenuOverlaySwiss };
const ToastRegion = { Playful: ToastRegionPlayful, Soft: ToastRegionSoft, Swiss: ToastRegionSwiss };
const Table = { Playful: TablePlayful, Soft: TableSoft, Swiss: TableSwiss };

// --- Tabs
const tabItems = [
  { id: "a", title: "One", content: "First" },
  { id: "b", title: "Two", content: "Second", disabled: true },
  { id: "c", title: "Three", content: "Third" },
];
run(
  "Tabs",
  LOOKS.flatMap((l: Look) => {
    const C = Tabs[l];
    return [
      [`${l} default`, () => <C label="Sections" items={tabItems} />],
      [`${l} third selected`, () => <C label="Sections" items={tabItems} defaultSelectedKey="c" />],
    ] as Case[];
  }),
);

// --- DateStrip
run(
  "DateStrip",
  LOOKS.map((l: Look) => {
    const C = DateStrip[l];
    return [
      `${l} selected with minValue`,
      () => (
        <C
          label="Delivery day"
          start={new CalendarDate(2026, 12, 28)}
          days={7}
          value={new CalendarDate(2026, 12, 29)}
          minValue={new CalendarDate(2026, 12, 29)}
        />
      ),
    ] as Case;
  }),
);

// --- Carousel
const slides = [<div key="1">One</div>, <div key="2">Two</div>, <div key="3">Three</div>];
run(
  "Carousel",
  LOOKS.flatMap((l: Look) => {
    const C = Carousel[l];
    return [
      ...[0, 1, 2].map((i) => [`${l} index ${i}`, () => <C label="Gallery" index={i}>{slides}</C>] as Case),
      [`${l} one slide`, () => <C label="Gallery"><div>Only</div></C>] as Case,
    ];
  }),
);

// --- Modal
const SIZES = ["sm", "md", "lg"] as const;
run(
  "Modal",
  LOOKS.flatMap((l: Look) => {
    const C = Modal[l];
    return [
      ...SIZES.map((size) => [`${l} open ${size}`, () => <C title="Edit" size={size} defaultOpen>Body</C>] as Case),
      [`${l} open with footer`, () => <C title="Edit" defaultOpen footer={<span>Footer</span>}>Body</C>] as Case,
      [`${l} alertdialog`, () => <C title="Delete?" role="alertdialog" defaultOpen>Cannot be undone</C>] as Case,
    ];
  }),
);

// --- MenuOverlay
const links = [
  { href: "/a", label: "Home" },
  { href: "/b", label: "Work", current: true },
  { href: "/c", label: "Contact" },
];
run(
  "MenuOverlay",
  LOOKS.flatMap((l: Look) => {
    const C = MenuOverlay[l];
    return [
      [`${l} closed`, () => <C triggerLabel="Menu" title="Menu" links={links} />],
      [`${l} open`, () => <C triggerLabel="Menu" title="Menu" links={links} defaultOpen secondary={<span>Say hi</span>} />],
    ] as Case[];
  }),
);

// --- ToastRegion
const PLACEMENTS = ["bottom-end", "bottom", "top-end", "top"] as const;
const showToast = (q: ReturnType<typeof createToastQueue>, extra: Record<string, unknown> = {}) =>
  act(() => {
    q({ title: "Saved", description: "All good", action: { label: "Undo", onAction: () => {} }, ...extra });
  });
const toastCase = (l: Look, placement: (typeof PLACEMENTS)[number], extra: Record<string, unknown> = {}) => () => {
  const q = createToastQueue();
  const C = ToastRegion[l] as (p: Record<string, unknown>) => ReactElement;
  const ui = <C queue={q} placement={placement} />;
  const { unmount } = render(ui);
  showToast(q, extra);
  unmount();
  return <C queue={q} placement={placement} />;
};
run(
  "ToastRegion",
  [
    ...LOOKS.flatMap((l: Look) => PLACEMENTS.map((p) => [`${l} ${p}`, toastCase(l, p)] as Case)),
    ...FILLS.map((color) => [`Playful color ${color}`, toastCase("Playful", "bottom-end", { tone: color })] as Case),
    ...TONES.map((tone) => [`Soft tone ${tone}`, toastCase("Soft", "bottom-end", { tone })] as Case),
  ],
);

// --- Table
type Row = { id: string; name: string; age: number; role: string };
const rows: Row[] = [
  { id: "1", name: "Ada", age: 36, role: "Eng" },
  { id: "2", name: "Bo", age: 24, role: "Design" },
  { id: "3", name: "Cy", age: 41, role: "Ops" },
];
const columns = [
  { id: "name" as const, label: "Name", isRowHeader: true },
  { id: "age" as const, label: "Age", align: "end" as const, allowsSorting: true },
  { id: "role" as const, label: "Role" },
];
run(
  "Table",
  LOOKS.flatMap((l: Look) => {
    const C = Table[l] as (p: Record<string, unknown>) => ReactElement;
    const base = { "aria-label": "People", columns, rows, getRowId: (r: Row) => r.id };
    return [
      [`${l} default`, () => <C {...base} />],
      [`${l} sorted ascending`, () => <C {...base} defaultSortDescriptor={{ column: "age", direction: "ascending" }} />],
      [`${l} actionable rows`, () => <C {...base} onRowAction={() => {}} />],
      [`${l} empty`, () => <C {...base} rows={[]} emptyState="Nothing here" />],
    ] as Case[];
  }),
);
