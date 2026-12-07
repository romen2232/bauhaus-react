import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { StackCardSwiss } from "./StackCardSwiss";

it("has a decorative 2px ink spine by default", () => {
  const { container } = render(<StackCardSwiss>Account A</StackCardSwiss>);
  const spine = container.querySelector('[aria-hidden="true"]');
  expect(spine).toHaveClass("bg-bh-ink", "w-0.5");
  expect(spine!.className).not.toMatch(/bh-accent/);
});

it("takes the accent spine only when accent is set", () => {
  const { container } = render(<StackCardSwiss accent>Account A</StackCardSwiss>);
  const spine = container.querySelector('[aria-hidden="true"]');
  expect(spine).toHaveClass("bg-bh-accent", "w-0.5");
  expect(spine!.className).not.toMatch(/bg-bh-ink/);
});

it("does not leak accent to the DOM", () => {
  render(<StackCardSwiss accent>Account A</StackCardSwiss>);
  expect(screen.getByText("Account A").closest("[accent]")).toBeNull();
});

it("renders the action", () => {
  render(<StackCardSwiss action={<button type="button">Add</button>}>Account A</StackCardSwiss>);
  expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
});

it("forwards className and ref", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <StackCardSwiss className="mb-2" ref={ref}>
      Account A
    </StackCardSwiss>,
  );
  expect(ref.current).toBeInstanceOf(HTMLDivElement);
  expect(ref.current).toHaveClass("mb-2", "border-bh-rule");
});
