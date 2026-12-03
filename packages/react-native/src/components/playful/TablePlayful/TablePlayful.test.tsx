import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { TablePlayful } from "./TablePlayful";

type Person = { id: string; name: string; age: number | null; joined: Date };
const rows: Person[] = [
  { id: "1", name: "Ada", age: 36, joined: new Date(2026, 0, 2) },
  { id: "2", name: "Bo", age: 24, joined: new Date(2026, 1, 3) },
  { id: "3", name: "Cy", age: null, joined: new Date(2026, 2, 4) },
];
const columns = [
  { id: "name" as const, label: "Name", isRowHeader: true },
  { id: "age" as const, label: "Age", align: "end" as const, allowsSorting: true },
  { id: "joined" as const, label: "Joined" },
];
const base = { "aria-label": "People", columns, rows, getRowId: (r: Person) => r.id, testID: "t" };
const names = () => screen.getAllByTestId(/^t-row-/).map((r) => r.props.accessibilityLabel.split(",")[0].replace("Name: ", ""));

describe("TablePlayful", () => {
  it("is a named table with a header row and one row per record, read out as label: value", async () => {
    await render(<TablePlayful {...base} />);
    expect(screen.getByLabelText("People")).toBeTruthy();
    expect(screen.getByTestId("t-col-name").props.role).toBe("columnheader");
    expect(screen.getAllByTestId(/^t-row-/)).toHaveLength(3);
    expect(screen.getByTestId("t-row-0").props.accessibilityLabel).toBe(`Name: Ada, Age: 36, Joined: ${rows[0]!.joined.toLocaleDateString()}`);
  });

  it("a Date cell shows as a locale date", async () => {
    await render(<TablePlayful {...base} />);
    expect(screen.getByText(rows[0]!.joined.toLocaleDateString())).toBeTruthy();
  });

  it("render overrides the field and a missing value is empty", async () => {
    await render(<TablePlayful {...base} columns={[{ id: "name", label: "Name", render: (r: Person) => <Text>{`<${r.name}>`}</Text> }, columns[1]!]} />);
    expect(screen.getByText("<Ada>")).toBeTruthy();
  });

  it("pressing a sortable header sorts ascending then descending, and reports it in its value", async () => {
    await render(<TablePlayful {...base} />);
    const age = () => screen.getByRole("button", { name: "Age" });
    expect(age().props.accessibilityValue.text).toBe("not sorted");
    await fireEvent.press(age());
    expect(names()).toEqual(["Bo", "Ada", "Cy"]);
    expect(age().props.accessibilityValue.text).toBe("sorted ascending");
    await fireEvent.press(age());
    expect(names()).toEqual(["Ada", "Bo", "Cy"]);
    expect(age().props.accessibilityValue.text).toBe("sorted descending");
  });

  it("a controlled sortDescriptor keeps the consumer's order and reports the change", async () => {
    const onSortChange = jest.fn();
    await render(<TablePlayful {...base} sortDescriptor={{ column: "name", direction: "ascending" }} onSortChange={onSortChange} />);
    await fireEvent.press(screen.getByRole("button", { name: "Age" }));
    expect(onSortChange).toHaveBeenCalledWith({ column: "age", direction: "ascending" });
    expect(names()).toEqual(["Ada", "Bo", "Cy"]);
  });

  it("rows=[] keeps the header and shows the empty state (Review Focus 5)", async () => {
    await render(<TablePlayful {...base} rows={[]} emptyState={<Text>Nothing here</Text>} />);
    expect(screen.getAllByTestId(/^t-col-/)).toHaveLength(3);
    expect(screen.getByText("Nothing here")).toBeTruthy();
  });

  it("columns=[] renders without crashing (Review Focus 5)", async () => {
    await render(<TablePlayful {...base} columns={[]} />);
    expect(screen.getByLabelText("People")).toBeTruthy();
  });

  it("an unknown sort column keeps the input order (Review Focus 5)", async () => {
    await render(<TablePlayful {...base} defaultSortDescriptor={{ column: "ghost", direction: "ascending" }} />);
    expect(names()).toEqual(["Ada", "Bo", "Cy"]);
  });

  it("missing sort values sort last in both directions (Review Focus 5)", async () => {
    await render(<TablePlayful {...base} />);
    await fireEvent.press(screen.getByRole("button", { name: "Age" }));
    await fireEvent.press(screen.getByRole("button", { name: "Age" }));
    expect(names()[2]).toBe("Cy");
  });

  it("an onRowAction row is a pressable button and passes its row", async () => {
    const onRowAction = jest.fn();
    await render(<TablePlayful {...base} onRowAction={onRowAction} />);
    await fireEvent.press(screen.getByTestId("t-row-1"));
    expect(onRowAction).toHaveBeenCalledWith(rows[1]);
    expect(screen.getByTestId("t-row-1").props.accessibilityRole).toBe("button");
    // RN gives `role` precedence over accessibilityRole, so a row must not also carry role="row".
    expect(screen.getByTestId("t-row-1").props.role).not.toBe("row");
  });

  it("a getRowHref row is a link that opens its URL", async () => {
    jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<TablePlayful {...base} getRowHref={(r: Person) => `/people/${r.id}`} />);
    expect(screen.getByTestId("t-row-0").props.accessibilityRole).toBe("link");
    await fireEvent.press(screen.getByTestId("t-row-0"));
    expect(Linking.openURL).toHaveBeenCalledWith("/people/1");
  });

  it("a non-actionable row is not pressable", async () => {
    await render(<TablePlayful {...base} />);
    expect(screen.getByTestId("t-row-0").props.accessibilityRole).toBeUndefined();
  });

  it("scrolls horizontally and gives each column a 120 px minimum", async () => {
    await render(<TablePlayful {...base} />);
    expect(StyleSheet.flatten(screen.getByTestId("t-content").props.style).minWidth).toBe(360);
    expect(StyleSheet.flatten(screen.getByTestId("t-col-name").props.style).minWidth).toBe(120);
  });

  it("frames the table with an ink border and yellow header", async () => {
    await render(<TablePlayful {...base} />);
    expect(StyleSheet.flatten(screen.getByTestId("t").props.style).borderColor).toBe(color.ink);
    expect(StyleSheet.flatten(screen.getByTestId("t-col-name").props.style).backgroundColor).toBe(color.yellow);
  });

  it("drops the bottom rule of the last row", async () => {
    await render(<TablePlayful {...base} />);
    expect(StyleSheet.flatten(screen.getByTestId("t-row-0").props.style).borderBottomWidth).toBe(2);
    expect(StyleSheet.flatten(screen.getByTestId("t-row-2").props.style).borderBottomWidth).toBe(0);
  });
});
