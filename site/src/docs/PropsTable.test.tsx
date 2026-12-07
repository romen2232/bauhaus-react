import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../look/LookContext";
import { PropsTable, propsFor } from "./PropsTable";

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
