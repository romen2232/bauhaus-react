import { render, screen } from "@testing-library/react";
import { FieldDescription, FieldLabel, FieldMessage } from "./FieldSlots";

const classes = { label: "L", required: "R", description: "D", error: "E", errorMarker: "M" };

describe("FieldLabel", () => {
  it("renders a label wired through labelProps", () => {
    const { container } = render(<FieldLabel classes={classes} labelProps={{ id: "l", htmlFor: "i" }}>Name</FieldLabel>);
    const el = container.querySelector("label");
    expect(el).toHaveAttribute("id", "l");
    expect(el).toHaveAttribute("for", "i");
    expect(el).toHaveClass("L");
    expect(el).not.toHaveClass("sr-only");
  });

  it("adds sr-only when hidden", () => {
    render(<FieldLabel classes={classes} hideLabel>Name</FieldLabel>);
    expect(screen.getByText("Name")).toHaveClass("sr-only");
  });

  it("appends the required marker", () => {
    render(<FieldLabel classes={classes} isRequired>Name</FieldLabel>);
    expect(screen.getByText("(required)")).toHaveClass("R");
  });

  it("can render as a span", () => {
    const { container } = render(<FieldLabel classes={classes} elementType="span">Name</FieldLabel>);
    expect(container.querySelector("span.L")).not.toBeNull();
  });
});

describe("FieldDescription", () => {
  it("renders with descriptionProps", () => {
    render(<FieldDescription classes={classes} descriptionProps={{ id: "d" }}>Help</FieldDescription>);
    expect(screen.getByText("Help")).toHaveAttribute("id", "d");
    expect(screen.getByText("Help")).toHaveClass("D");
  });

  it("renders nothing when empty", () => {
    const { container } = render(<FieldDescription classes={classes} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("FieldMessage", () => {
  it("renders only while invalid, with marker and errorMessageProps", () => {
    const { container, rerender } = render(<FieldMessage classes={classes} isInvalid errorMessageProps={{ id: "e" }}>Bad</FieldMessage>);
    expect(screen.getByText("Bad")).toHaveAttribute("id", "e");
    expect(container.querySelector("span.M")).toHaveAttribute("aria-hidden", "true");
    rerender(<FieldMessage classes={classes} isInvalid={false}>Bad</FieldMessage>);
    expect(container).toBeEmptyDOMElement();
  });

  it("omits the marker when the class is empty", () => {
    const { container } = render(<FieldMessage classes={{ ...classes, errorMarker: "" }} isInvalid>Bad</FieldMessage>);
    expect(container.querySelector("[aria-hidden]")).toBeNull();
  });
});
