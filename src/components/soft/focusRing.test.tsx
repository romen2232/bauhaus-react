import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CalendarDate } from "@internationalized/date";
import { MenuOverlaySoft } from "./MenuOverlaySoft/MenuOverlaySoft";
import { TabsSoft } from "./TabsSoft/TabsSoft";
import { DateStripSoft } from "./DateStripSoft/DateStripSoft";
import { TextFieldSoft } from "./TextFieldSoft/TextFieldSoft";
import { TextAreaSoft } from "./TextAreaSoft/TextAreaSoft";
import { CheckboxSoft } from "./CheckboxSoft/CheckboxSoft";
import { SwitchSoft } from "./SwitchSoft/SwitchSoft";
import { RadioGroupSoft } from "./RadioGroupSoft/RadioGroupSoft";
import { SelectSoft } from "./SelectSoft/SelectSoft";
import { TableSoft } from "./TableSoft/TableSoft";

// Same guard as playful/focusRing.test.tsx: in Tailwind 4.3, `outline-none`/`outline-hidden` set
// --tw-outline-style: none, so a React Aria control that hides the outline must restore the style.
const killsFocusRing = (el: Element) =>
  (el.classList.contains("outline-none") || el.classList.contains("outline-hidden")) &&
  !el.classList.contains("data-[focus-visible]:outline-solid");

it("MenuOverlaySoft trigger and close button keep a visible focus ring", async () => {
  render(<MenuOverlaySoft triggerLabel="Menu" title="Site menu" links={[{ href: "#a", label: "A" }]} />);
  const trigger = screen.getByRole("button", { name: "Menu" });
  expect(killsFocusRing(trigger)).toBe(false);
  await userEvent.click(trigger);
  expect(killsFocusRing(screen.getByRole("button", { name: "Close menu" }))).toBe(false);
});

it("TabsSoft keeps a visible focus ring on tabs and panels", () => {
  render(
    <TabsSoft
      label="View"
      items={[
        { id: "a", title: "Day", content: "P1" },
        { id: "b", title: "Week", content: "P2" },
      ]}
    />,
  );
  for (const tab of screen.getAllByRole("tab")) expect(killsFocusRing(tab)).toBe(false);
  expect(killsFocusRing(screen.getByRole("tabpanel"))).toBe(false);
});

it("DateStripSoft keeps a visible focus ring on every day", () => {
  render(<DateStripSoft label="Pick" start={new CalendarDate(2026, 11, 16)} />);
  for (const radio of screen.getAllByRole("radio")) expect(killsFocusRing(radio.closest("label")!)).toBe(false);
});

it("TextFieldSoft keeps a visible focus ring", () => {
  render(<TextFieldSoft label="Name" />);
  expect(killsFocusRing(screen.getByRole("textbox"))).toBe(false);
});

it("TextAreaSoft keeps a visible focus ring", () => {
  render(<TextAreaSoft label="Notes" />);
  expect(killsFocusRing(screen.getByRole("textbox"))).toBe(false);
});

it("CheckboxSoft keeps a visible focus ring on its box", () => {
  const { container } = render(<CheckboxSoft label="Terms" />);
  const box = container.querySelector("[aria-hidden]")!;
  expect(box.className).toContain("group-data-[focus-visible]:outline-bh-ink");
  expect(killsFocusRing(screen.getByRole("checkbox").closest("label")!)).toBe(false);
});

it("SwitchSoft keeps a visible focus ring on its track", () => {
  const { container } = render(<SwitchSoft label="Alerts" />);
  const track = container.querySelector("[aria-hidden]")!;
  expect(track.className).toContain("group-data-[focus-visible]:outline-bh-ink");
  expect(killsFocusRing(screen.getByRole("switch").closest("label")!)).toBe(false);
});

it("RadioGroupSoft keeps a visible focus ring on its circles", () => {
  const { container } = render(<RadioGroupSoft label="Via" options={[{ value: "a", label: "Email" }]} />);
  const circle = container.querySelector("[aria-hidden]")!;
  expect(circle.className).toContain("group-data-[focus-visible]:outline-bh-ink");
  expect(killsFocusRing(screen.getByRole("radio").closest("label")!)).toBe(false);
});

it("SelectSoft keeps a visible focus ring on its trigger, options and empty listbox", async () => {
  const { unmount } = render(<SelectSoft label="Fruit" items={[{ id: "a", label: "Apple" }]} />);
  const trigger = screen.getByRole("button", { name: /Fruit/ });
  expect(killsFocusRing(trigger)).toBe(false);
  expect(trigger.className).toContain("data-[focus-visible]:outline-bh-ink");
  await userEvent.click(trigger);
  expect(killsFocusRing(screen.getByRole("option", { name: "Apple" }))).toBe(false);
  expect(killsFocusRing(screen.getByRole("listbox"))).toBe(false);
  unmount();
});

it("TableSoft keeps a visible focus ring on columns, rows and cells", () => {
  render(
    <TableSoft
      aria-label="Projects"
      columns={[
        { id: "name", label: "Name", allowsSorting: true },
        { id: "users", label: "Users" },
      ]}
      rows={[{ name: "Aurora", users: 12 }]}
      getRowId={(r) => r.name}
      onRowAction={() => {}}
    />,
  );
  const parts = [
    ...screen.getAllByRole("columnheader"),
    ...screen.getAllByRole("row"),
    ...screen.getAllByRole("gridcell"),
    ...screen.getAllByRole("rowheader"),
  ];
  for (const part of parts) expect(killsFocusRing(part)).toBe(false);
  expect(screen.getAllByRole("gridcell")[0]!.className).toContain("data-[focus-visible]:outline-bh-ink");
});

const RING = ["outline-hidden", "data-[focus-visible]:outline-solid", "data-[focus-visible]:outline-2", "data-[focus-visible]:outline-offset-2", "data-[focus-visible]:outline-bh-ink"];
const hasFullRing = (el: Element) => RING.every((c) => el.classList.contains(c));

it("every shared ring spot carries the full ring including the offset (Tabs, MenuOverlay, DateStrip)", async () => {
  const tabs = render(<TabsSoft label="S" items={[{ id: "a", title: "One", content: "P1" }]} />);
  expect(hasFullRing(screen.getByRole("tab"))).toBe(true);
  expect(hasFullRing(screen.getByRole("tabpanel"))).toBe(true);
  tabs.unmount();
  const menu = render(<MenuOverlaySoft triggerLabel="Menu" title="Site menu" links={[{ href: "#a", label: "A" }]} />);
  const trigger = screen.getByRole("button", { name: "Menu" });
  expect(hasFullRing(trigger)).toBe(true);
  await userEvent.click(trigger);
  expect(hasFullRing(screen.getByRole("button", { name: "Close menu" }))).toBe(true);
  menu.unmount();
  render(<DateStripSoft label="Pick" start={new CalendarDate(2026, 11, 16)} />);
  for (const radio of screen.getAllByRole("radio")) expect(hasFullRing(radio.closest("label")!)).toBe(true);
});
