import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { TextLinkSoft } from "./TextLinkSoft";

it("is a link named by its text, with a right arrow by default", () => {
  const { container } = render(<TextLinkSoft href="/x">See times</TextLinkSoft>);
  expect(screen.getByRole("link", { name: "See times" })).toBeInTheDocument();
  expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent("→");
});

it("shows the chosen arrow", () => {
  const { container } = render(<TextLinkSoft href="/x" arrow="down">More</TextLinkSoft>);
  expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent("↓");
});

it("is underlined at rest with a subtle decoration that firms up on hover", () => {
  render(<TextLinkSoft href="/x">See times</TextLinkSoft>);
  const link = screen.getByRole("link");
  expect(link).toHaveClass("underline", "underline-offset-4", "decoration-bh-charcoal/40");
  expect(link).toHaveClass("hover:decoration-bh-ink", "hover:decoration-2");
  expect(link.className).not.toMatch(/no-underline/);
});

it("still defaults to the right arrow", () => {
  const { container } = render(<TextLinkSoft href="/x">See times</TextLinkSoft>);
  expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent("→");
});

it("forwards className and ref", () => {
  const ref = createRef<HTMLAnchorElement>();
  render(<TextLinkSoft href="/x" className="mt-2" ref={ref}>See times</TextLinkSoft>);
  expect(screen.getByRole("link")).toHaveClass("mt-2");
  expect(ref.current).toBe(screen.getByRole("link"));
});
