import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { CardSoft } from "./CardSoft";

it("is a rounded paper article with ink text and a charcoal outline without href", () => {
  render(<CardSoft header={<h3>Today</h3>}>Two rooms free</CardSoft>);
  expect(screen.getByRole("article")).toHaveClass("rounded-bh-soft", "bg-bh-paper", "text-bh-ink", "border", "border-bh-charcoal");
});

it("draws the header as a charcoal block with paper text and paper focus rings", () => {
  render(<CardSoft header={<h3>Today</h3>}>Two rooms free</CardSoft>);
  const header = screen.getByRole("heading").parentElement!;
  expect(header).toHaveClass("bg-bh-charcoal", "text-bh-paper", "[--bh-ring:var(--color-bh-paper)]");
});

it("puts one decorative circle in the header, hidden from assistive technology", () => {
  render(<CardSoft header={<h3>Today</h3>}>Two rooms free</CardSoft>);
  const header = screen.getByRole("heading").parentElement!;
  const decor = header.querySelector("[aria-hidden='true']")!;
  expect(decor).toHaveClass("rounded-full", "bg-bh-red", "absolute");
  expect(decor).toBeEmptyDOMElement();
  expect(header.querySelectorAll("[aria-hidden='true']")).toHaveLength(1);
});

it("caps a header-less card with a hidden charcoal band and no circle", () => {
  render(<CardSoft data-testid="card">Body</CardSoft>);
  const hidden = screen.getByTestId("card").querySelectorAll("[aria-hidden='true']");
  expect(hidden).toHaveLength(1);
  expect(hidden[0]).toHaveClass("bg-bh-charcoal", "h-3");
  expect(screen.getByTestId("card").querySelector(".bg-bh-red")).toBeNull();
});

it("keeps the default ink focus ring for content in the body", () => {
  render(<CardSoft>Body</CardSoft>);
  const article = screen.getByRole("article");
  expect(article).not.toHaveClass("[--bh-ring:var(--color-bh-ink)]");
  expect(screen.getByText("Body")).toHaveClass("[--bh-ring:var(--color-bh-ink)]");
});

it("becomes one link with href that turns white with an ink outline on hover", () => {
  render(<CardSoft href="/today" header={<h3>Today</h3>}>Two rooms free</CardSoft>);
  const link = screen.getByRole("link");
  expect(link).toHaveTextContent("TodayTwo rooms free");
  expect(link).toHaveClass("hover:bg-bh-paper-white", "hover:border-bh-ink", "focus-visible:outline-bh-ink");
});

it("forwards className and ref", () => {
  const ref = createRef<HTMLElement>();
  render(<CardSoft className="mt-4" ref={ref}>Body</CardSoft>);
  expect(screen.getByRole("article")).toHaveClass("mt-4");
  expect(ref.current).toBe(screen.getByRole("article"));
});
