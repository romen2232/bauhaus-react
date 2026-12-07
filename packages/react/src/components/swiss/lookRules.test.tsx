import type { ReactElement } from "react";
import { render, screen } from "@testing-library/react";
import { ButtonSwiss } from "./ButtonSwiss/ButtonSwiss";
import { IconButtonSwiss } from "./IconButtonSwiss/IconButtonSwiss";
import { TextLinkSwiss } from "./TextLinkSwiss/TextLinkSwiss";
import { TagSwiss } from "./TagSwiss/TagSwiss";
import { ChipSwiss } from "./ChipSwiss/ChipSwiss";
import { CardSwiss } from "./CardSwiss/CardSwiss";
import { StackCardSwiss } from "./StackCardSwiss/StackCardSwiss";
import { ProjectCardSwiss } from "./ProjectCardSwiss/ProjectCardSwiss";
import { TopBarSwiss } from "./TopBarSwiss/TopBarSwiss";
import { FooterSwiss } from "./FooterSwiss/FooterSwiss";
import { BottomNavSwiss } from "./BottomNavSwiss/BottomNavSwiss";
import { MenuOverlaySwiss } from "./MenuOverlaySwiss/MenuOverlaySwiss";
import { TabsSwiss } from "./TabsSwiss/TabsSwiss";
import { DateStripSwiss } from "./DateStripSwiss/DateStripSwiss";
import { CalendarDate } from "@internationalized/date";
import { CarouselSwiss } from "./CarouselSwiss/CarouselSwiss";
import { AudioPlayerSwiss } from "./AudioPlayerSwiss/AudioPlayerSwiss";
import { TextFieldSwiss } from "./TextFieldSwiss/TextFieldSwiss";
import { TextAreaSwiss } from "./TextAreaSwiss/TextAreaSwiss";
import { CheckboxSwiss } from "./CheckboxSwiss/CheckboxSwiss";
import { SwitchSwiss } from "./SwitchSwiss/SwitchSwiss";
import { RadioGroupSwiss } from "./RadioGroupSwiss/RadioGroupSwiss";
import { SelectSwiss } from "./SelectSwiss/SelectSwiss";
import { TableSwiss } from "./TableSwiss/TableSwiss";
import { BarChartSwiss } from "./BarChartSwiss/BarChartSwiss";
import { LineChartSwiss } from "./LineChartSwiss/LineChartSwiss";
import { DonutChartSwiss } from "./DonutChartSwiss/DonutChartSwiss";
import { SparklineSwiss } from "./SparklineSwiss/SparklineSwiss";
import userEvent from "@testing-library/user-event";

const FORBIDDEN =
  /^(border(-[xytrbl])?-(2|4|8)|divide-[xy]-(2|4|8)|shadow(-.*)?|-?translate-.*|text-bh-yellow|text-bh-accent|rounded-bh-soft(-sm)?|font-bh-(display|body)|font-(medium|semibold|bold|extrabold|black)|(bg|text|border|divide)-bh-(red|yellow|blue|navy|sky|pink|orange|sand|paper))$/;

const selectItems = [{ id: "a", label: "Apple" }];
const chartData = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 40 },
];

type TableRow = { id: string; name: string; users: number };
const tableColumns: import("../_base/Table/tableTypes").TableColumn<TableRow>[] = [
  { id: "name", label: "Name", allowsSorting: true },
  { id: "users", label: "Users", align: "end" },
];
const tableRows: TableRow[] = [{ id: "a", name: "Aurora", users: 12 }];
const chartSeries = ["A", "B", "C"].map((id) => ({ id, label: id, data: chartData }));

const donutMany = Array.from({ length: 8 }, (_, i) => ({ label: `Item ${i + 1}`, value: i + 1 }));

type LookCase = [string, ReactElement, { round?: boolean }?];

// Only RadioGroupSwiss may be round: a square radio would read as a checkbox.
const radioOptions = [
  { value: "a", label: "Email" },
  { value: "b", label: "Phone" },
];

const cases: LookCase[] = [
  ["ButtonSwiss solid", <ButtonSwiss>Transfer</ButtonSwiss>],
  ["ButtonSwiss outline", <ButtonSwiss variant="outline">Transfer</ButtonSwiss>],
  ["ButtonSwiss color", <ButtonSwiss variant="color">Transfer</ButtonSwiss>],
  ["ButtonSwiss small", <ButtonSwiss size="sm">Transfer</ButtonSwiss>],
  ["IconButtonSwiss outline", <IconButtonSwiss aria-label="Add">+</IconButtonSwiss>],
  [
    "IconButtonSwiss solid",
    <IconButtonSwiss aria-label="Add" variant="solid">
      +
    </IconButtonSwiss>,
  ],
  ["TextLinkSwiss", <TextLinkSwiss href="#">See times</TextLinkSwiss>],
  ["TagSwiss", <TagSwiss>Open</TagSwiss>],
  ["ChipSwiss", <ChipSwiss icon="◷">1 Day</ChipSwiss>],
  ["CardSwiss", <CardSwiss header="Summary">Balance</CardSwiss>],
  ["CardSwiss link", <CardSwiss href="#" header="Summary">Balance</CardSwiss>],
  ["StackCardSwiss", <StackCardSwiss action="+">Account</StackCardSwiss>],
  [
    "ProjectCardSwiss",
    <ProjectCardSwiss href="#" initial="A" title="Account" tag={{ label: "New" }} media="Chart" />,
  ],
  ["TopBarSwiss", <TopBarSwiss brand="bauhaus-react" meta={["CHF"]} action="Menu" />],
  ["FooterSwiss", <FooterSwiss columns={["Accounts", "Support"]} bottom="©" />],
  [
    "BottomNavSwiss",
    <BottomNavSwiss label="Main" items={[{ href: "/", label: "Home", icon: "⌂", current: true }]} />,
  ],
  [
    "MenuOverlaySwiss",
    <MenuOverlaySwiss
      triggerLabel="Menu"
      title="Account menu"
      links={[{ href: "#", label: "Accounts", current: true }]}
      secondary="Help"
      defaultOpen
    />,
  ],
  [
    "TabsSwiss",
    <TabsSwiss label="Statement period" items={[{ id: "daily", title: "Daily", content: "Transactions" }]} />,
  ],
  ["DateStripSwiss", <DateStripSwiss label="Payment date" start={new CalendarDate(2026, 11, 16)} />],
  [
    "CarouselSwiss",
    <CarouselSwiss label="Accounts">
      <div>A</div>
      <div>B</div>
    </CarouselSwiss>,
  ],
  ["AudioPlayerSwiss", <AudioPlayerSwiss src="/a.mp3" title="Intro" />],
  ["TextFieldSwiss", <TextFieldSwiss label="Name" />],
  ["TextFieldSwiss invalid", <TextFieldSwiss label="Name" isInvalid errorMessage="Required" />],
  ["TextAreaSwiss", <TextAreaSwiss label="Notes" />],
  ["TextAreaSwiss invalid", <TextAreaSwiss label="Notes" isInvalid errorMessage="Required" />],
  ["CheckboxSwiss", <CheckboxSwiss label="Terms" />],
  ["CheckboxSwiss invalid", <CheckboxSwiss label="Terms" isInvalid errorMessage="Required" />],
  ["CheckboxSwiss selected", <CheckboxSwiss label="Terms" defaultSelected />],
  ["SwitchSwiss", <SwitchSwiss label="Alerts" />],
  ["SwitchSwiss invalid", <SwitchSwiss label="Alerts" isInvalid errorMessage="Required" />],
  ["SwitchSwiss on", <SwitchSwiss label="Alerts" defaultSelected />],
  ["RadioGroupSwiss", <RadioGroupSwiss label="Via" options={radioOptions} />, { round: true }],
  ["RadioGroupSwiss invalid", <RadioGroupSwiss label="Via" options={radioOptions} isInvalid errorMessage="Required" />, { round: true }],
  ["RadioGroupSwiss selected", <RadioGroupSwiss label="Via" options={radioOptions} defaultValue="a" />, { round: true }],
  ["SelectSwiss", <SelectSwiss label="Fruit" items={selectItems} />],
  ["SelectSwiss invalid", <SelectSwiss label="Fruit" items={selectItems} isInvalid errorMessage="Required" />],
  ["SelectSwiss selected", <SelectSwiss label="Fruit" items={selectItems} defaultSelectedKey="a" />],
  [
    "TableSwiss",
    <TableSwiss
      aria-label="Projects"
      columns={tableColumns}
      rows={tableRows}
      getRowId={(r) => r.id}
      onRowAction={() => {}}
    />,
  ],
  ["BarChartSwiss", <BarChartSwiss title="Visits" data={chartData} />],
  ["BarChartSwiss highlighted", <BarChartSwiss title="Visits" data={chartData} highlight="Feb" />],
  ["LineChartSwiss", <LineChartSwiss title="Visits" data={chartData} />],
  ["LineChartSwiss 3 series", <LineChartSwiss title="Visits" series={chartSeries} />],
  ["LineChartSwiss highlighted", <LineChartSwiss title="Visits" data={chartData} highlight="Feb" />],
  ["DonutChartSwiss", <DonutChartSwiss title="Spend" data={chartData} />],
  ["DonutChartSwiss highlighted", <DonutChartSwiss title="Spend" data={chartData} highlight="Feb" />],
  ["DonutChartSwiss grouped", <DonutChartSwiss title="Spend" data={donutMany} showValues />],
  ["SparklineSwiss", <SparklineSwiss title="Trend" data={chartData} />],
  ["SparklineSwiss highlighted", <SparklineSwiss title="Trend" data={chartData} highlight="Jan" />],
];

it.each(cases)("%s follows the Swiss look rules", (_name, element, options) => {
  const { container } = render(element);
  const elements = [...container.ownerDocument.body.querySelectorAll("*")];
  const tokens = elements.flatMap((el) =>
    (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean),
  );
  const offending = tokens.filter((token) => {
    const bare = token.split(":").pop()!;
    return (
      FORBIDDEN.test(bare) ||
      (bare.startsWith("rounded") &&
        bare !== "rounded-none" &&
        !(options?.round && bare === "rounded-full"))
    );
  });
  expect(offending).toEqual([]);

  for (const el of elements) {
    const classes = (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);
    expect(classes.filter((token) => token.includes("bh-accent")).length).toBeLessThanOrEqual(1);
  }
});

it.each([
  ["CheckboxSwiss", <CheckboxSwiss label="Terms" isInvalid errorMessage="Required" />],
  ["SwitchSwiss", <SwitchSwiss label="Alerts" isInvalid errorMessage="Required" />],
  ["RadioGroupSwiss", <RadioGroupSwiss label="Via" options={radioOptions} isInvalid errorMessage="Required" />],
  ["SelectSwiss", <SelectSwiss label="Fruit" items={selectItems} isInvalid errorMessage="Required" />],
])("Swiss invalid %s has exactly one bh-accent token", (_name, element) => {
  const { container } = render(element);
  const accents = [...container.ownerDocument.body.querySelectorAll("*")]
    .flatMap((el) => (el.getAttribute("class") ?? "").split(/\s+/))
    .filter((token) => token.includes("bh-accent"));
  expect(accents).toHaveLength(1);
});

it("SelectSwiss popover follows the Swiss look rules when open", async () => {
  render(<SelectSwiss label="Fruit" items={selectItems} defaultSelectedKey="a" />);
  await userEvent.click(screen.getByRole("button", { name: /Fruit/ }));
  const popover = screen.getByRole("listbox").closest("[data-trigger]")!;
  const tokens = [popover, ...popover.querySelectorAll("*")].flatMap((el) =>
    (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean),
  );
  expect(
    tokens.filter((t) => {
      const bare = t.split(":").pop()!;
      return FORBIDDEN.test(bare) || (bare.startsWith("rounded") && bare !== "rounded-none");
    }),
  ).toEqual([]);
});
