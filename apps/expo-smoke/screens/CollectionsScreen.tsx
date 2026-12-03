import { CalendarDate } from "@internationalized/date";
import {
  CarouselPlayful,
  CarouselSoft,
  CarouselSwiss,
  DateStripPlayful,
  DateStripSoft,
  DateStripSwiss,
  TablePlayful,
  TableSoft,
  TableSwiss,
  TabsPlayful,
  TabsSoft,
  TabsSwiss,
} from "bauhaus-react-native";
import { StyleSheet, Text, View } from "react-native";
import { Stack } from "./shared";

const TABS = [
  { id: "a", title: "Overview", content: <Text>Overview panel</Text> },
  { id: "b", title: "Billing", content: <Text>Billing panel (disabled)</Text>, disabled: true },
  { id: "c", title: "Team", content: <Text>Team panel</Text> },
];

type Row = { id: string; name: string; role: string; age: number | null };
const ROWS: Row[] = [
  { id: "1", name: "Ada", role: "Engineer", age: 36 },
  { id: "2", name: "Bo", role: "Designer", age: 24 },
  { id: "3", name: "Cy", role: "Ops", age: null },
];
const COLUMNS = [
  { id: "name" as const, label: "Name", isRowHeader: true },
  { id: "role" as const, label: "Role" },
  { id: "age" as const, label: "Age", align: "end" as const, allowsSorting: true },
];

const LOOKS = [
  { name: "Playful", Tabs: TabsPlayful, DateStrip: DateStripPlayful, Carousel: CarouselPlayful, Table: TablePlayful },
  { name: "Soft", Tabs: TabsSoft, DateStrip: DateStripSoft, Carousel: CarouselSoft, Table: TableSoft },
  { name: "Swiss", Tabs: TabsSwiss, DateStrip: DateStripSwiss, Carousel: CarouselSwiss, Table: TableSwiss },
] as const;

/** Tabs with a disabled tab, a date strip across a year boundary, a three-slide carousel and sortable, actionable and empty tables in every look. */
export function CollectionsScreen() {
  return (
    <>
      {LOOKS.map(({ name, Tabs, DateStrip, Carousel, Table }) => (
        <Stack key={`c-${name}`} title={`Collections ${name}`}>
          <Tabs label={`${name} sections`} items={TABS} />
          <DateStrip label={`${name} delivery day`} start={new CalendarDate(2026, 12, 29)} defaultValue={new CalendarDate(2026, 12, 31)} />
          <Carousel label={`${name} gallery`}>
            {["One", "Two", "Three"].map((t) => (
              <View key={t} style={styles.slide}>
                <Text>{`Slide ${t}`}</Text>
              </View>
            ))}
          </Carousel>
          <Table aria-label={`${name} people`} columns={COLUMNS} rows={ROWS} getRowId={(r) => r.id} onRowAction={() => {}} />
          <Table aria-label={`${name} empty`} columns={COLUMNS} rows={[]} getRowId={(r: Row) => r.id} emptyState={<Text>No people yet</Text>} />
        </Stack>
      ))}
    </>
  );
}

const styles = StyleSheet.create({ slide: { height: 120, alignItems: "center", justifyContent: "center", backgroundColor: "#e9e1d3" } });
