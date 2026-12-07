import { render, screen } from "@testing-library/react";
import { CardSoft } from "./CardSoft";
import { CheckboxSoft } from "./CheckboxSoft";
import { RadioGroupSoft } from "./RadioGroupSoft";
import { SelectSoft } from "./SelectSoft";
import { SwitchSoft } from "./SwitchSoft";
import { TextAreaSoft } from "./TextAreaSoft";
import { TextFieldSoft } from "./TextFieldSoft";

/** Text colour utilities between an element and the card, nearest first: the card's must be the only one. */
function coloursUpTo(el: Element, root: Element): string[] {
  const found: string[] = [];
  for (let node: Element | null = el; node && node !== root; node = node.parentElement) {
    found.push(...node.className.split(/\s+/).filter((c) => /^text-bh-(ink|charcoal|paper|muted-text)/.test(c)));
  }
  return found;
}

it("labels of Soft controls inherit the card's foreground", () => {
  render(
    <CardSoft data-testid="card">
      <SwitchSoft label="Digest" />
      <CheckboxSoft label="Terms" />
      <RadioGroupSoft label="Plan" options={[{ value: "a", label: "Monthly" }]} />
      <TextFieldSoft label="Name" />
      <TextAreaSoft label="Message" />
      <SelectSoft label="Room" items={[{ id: "a", label: "A" }]} />
    </CardSoft>,
  );
  const card = screen.getByTestId("card");
  expect(card).toHaveClass("text-bh-paper");
  for (const text of ["Digest", "Terms", "Plan", "Monthly", "Name", "Message", "Room"]) {
    const el = screen.getAllByText(text).find((e) => e.tagName !== "OPTION")!;
    expect(coloursUpTo(el, card), text).toEqual([]);
  }
});

it("a Soft error message inherits it too", () => {
  render(
    <CardSoft data-testid="card">
      <SwitchSoft label="Digest" isInvalid errorMessage="Turn on to continue" />
    </CardSoft>,
  );
  expect(coloursUpTo(screen.getByText("Turn on to continue"), screen.getByTestId("card"))).toEqual([]);
});
