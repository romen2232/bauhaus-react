import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../look/LookContext";
import { PropsTable, loadProps, propsFor } from "./PropsTable";

beforeAll(() => loadProps("native"));

const renderTable = (name: string) =>
  render(
    <MemoryRouter>
      <LookProvider>
        <PropsTable docs={propsFor(name)} />
      </LookProvider>
    </MemoryRouter>,
  );

test("shows the fields of an array item type under its prop", () => {
  renderTable("Stepper");
  const shape = screen.getByRole("table", { name: "StepperStep fields" });
  const color = within(shape).getByRole("rowheader", { name: "color" }).closest("tr")!;
  expect(color).toHaveTextContent('"ink"');
  expect(color).not.toHaveTextContent("required");
  const label = within(shape).getByRole("rowheader", { name: "label" }).closest("tr")!;
  expect(label).toHaveTextContent("required");
  expect(label).toHaveTextContent("ReactNode");
});

test("shows nested shapes", () => {
  renderTable("LineChartPlayful");
  expect(screen.getByRole("table", { name: "ChartSeries fields" })).toBeInTheDocument();
  expect(screen.getAllByRole("table", { name: "ChartDatum fields" }).length).toBeGreaterThan(0);
});

test("renders backticked names in descriptions as inline code", () => {
  const { container } = renderTable("Stepper");
  expect(container.querySelector("td code")).toHaveTextContent(/\S/);
  expect(container.textContent).not.toContain("`");
});

describe("propsFor", () => {
  const names = (docs: ReturnType<typeof propsFor>) => docs.flatMap((d) => (d.inherited ? [] : [d.name]));

  test("reads the web package's props by default", () => {
    expect(names(propsFor("ButtonPlayful"))).not.toContain("onPress");
    expect(names(propsFor("ButtonPlayful", "web"))).toEqual(names(propsFor("ButtonPlayful")));
  });

  test("reads the native package's props for native", () => {
    const native = names(propsFor("ButtonPlayful", "native"));
    expect(native).toContain("onPress");
    expect(native).toContain("accessibilityLabel");
    expect(native).not.toContain("className");
  });
});

test("loads the native prop tables on demand", async () => {
  vi.resetModules();
  const fresh = await import("./PropsTable");
  expect(fresh.propsLoaded("web")).toBe(true);
  expect(fresh.propsLoaded("native")).toBe(false);
  expect(() => fresh.propsFor("ButtonPlayful", "native")).toThrow("native props are not loaded");
  await fresh.loadProps("native");
  expect(fresh.propsLoaded("native")).toBe(true);
  expect(fresh.exportsComponent("ButtonPlayful", "native")).toBe(true);
});
