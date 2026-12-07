import { render, screen } from "@testing-library/react";
import { FooterPlayful } from "./FooterPlayful";

it("renders a contentinfo landmark with one ruled cell per column", () => {
  render(<FooterPlayful columns={[<p key="a">A</p>, <p key="b">B</p>, <p key="c">C</p>]} />);
  const footer = screen.getByRole("contentinfo");
  const grid = footer.firstElementChild!;
  expect(grid).toHaveClass("grid-cols-1", "md:grid-cols-3", "gap-0.5", "bg-bh-ink", "border-2", "border-bh-ink");
  expect(grid.className).not.toMatch(/bh-rule|gap-px|(^| )border( |$)/);
  expect(grid.children).toHaveLength(3);
});

it("clamps more than 6 columns to 6 per row", () => {
  const cols = Array.from({ length: 8 }, (_, i) => <p key={i}>{i}</p>);
  render(<FooterPlayful columns={cols} />);
  expect(screen.getByRole("contentinfo").firstElementChild).toHaveClass("md:grid-cols-6");
});

it("renders an optional bottom row", () => {
  render(<FooterPlayful columns={[<p key="a">A</p>]} bottom="Lorem ipsum dolor" />);
  expect(screen.getByText("Lorem ipsum dolor")).toHaveClass("uppercase", "border-x-2", "border-b-2", "border-bh-ink");
  expect(screen.getByText("Lorem ipsum dolor").className).not.toMatch(/bh-rule/);
});
