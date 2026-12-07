import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { BarChartPlayful } from "./BarChartPlayful";

const data = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 40 },
  { label: "Mar", value: 25 },
  { label: "Apr", value: 31 },
];
const marks = (c: HTMLElement) => [...c.querySelectorAll("rect[data-chart-mark]")];

it("is a figure named by its title with a data table", () => {
  render(<BarChartPlayful title="Visits" data={data} />);
  expect(screen.getByRole("figure", { name: "Visits" })).toBeInTheDocument();
  expect(screen.getByRole("table", { name: "Visits" })).toBeInTheDocument();
});

it("draws every bar in red (one series, one colour), each outlined in ink", () => {
  const { container } = render(<BarChartPlayful title="Visits" data={data} />);
  const m = marks(container);
  for (const bar of m) expect(bar).toHaveClass("fill-bh-red", "stroke-bh-ink", "stroke-2");
});

it("highlight prints that bar's value and sets the others to paper", () => {
  const { container } = render(<BarChartPlayful title="Visits" data={data} highlight="Feb" />);
  const m = marks(container);
  expect(m[1]).toHaveClass("fill-bh-red", "stroke-bh-ink");
  for (const i of [0, 2, 3]) expect(m[i]).toHaveClass("fill-bh-paper", "stroke-bh-ink");
  expect(container.querySelectorAll("[data-chart-label]")).toHaveLength(1);
});

it("an unknown highlight leaves every bar in its tone", () => {
  const { container } = render(<BarChartPlayful title="Visits" data={data} highlight="Nope" />);
  for (const bar of marks(container)) expect(bar).toHaveClass("fill-bh-red");
});

it("takes a custom tone cycle", () => {
  const { container } = render(<BarChartPlayful title="Visits" data={data} tones={["navy", "pink"]} />);
  const m = marks(container);
  expect(m[0]).toHaveClass("fill-bh-navy");
  expect(m[1]).toHaveClass("fill-bh-pink");
  expect(m[2]).toHaveClass("fill-bh-navy");
});

it("highlight keeps the highlighted bar's own tone from a custom cycle", () => {
  const { container } = render(
    <BarChartPlayful title="Visits" data={data} tones={["navy", "pink"]} highlight="Mar" />,
  );
  const m = marks(container);
  expect(m[2]).toHaveClass("fill-bh-navy");
  expect(m[1]).toHaveClass("fill-bh-paper");
});

it("falls back to the default colours for an empty cycle", () => {
  const { container } = render(<BarChartPlayful title="Visits" data={data} tones={[]} />);
  expect(marks(container)[0]).toHaveClass("fill-bh-red");
});

it("has the baseline but no gridlines", () => {
  const { container } = render(<BarChartPlayful title="Visits" data={data} />);
  expect(container.querySelectorAll("[data-chart-baseline]")).toHaveLength(1);
  expect(container.querySelectorAll("[data-chart-grid]")).toHaveLength(0);
});

it("forwards className and ref", () => {
  const ref = createRef<HTMLElement>();
  render(<BarChartPlayful title="Visits" data={data} className="extra" ref={ref} />);
  expect(screen.getByRole("figure")).toHaveClass("extra");
  expect(ref.current?.tagName).toBe("FIGURE");
});
