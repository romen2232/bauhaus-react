import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { CardSoft } from "./CardSoft/CardSoft";
import { CheckboxSoft } from "./CheckboxSoft/CheckboxSoft";
import { FooterSoft } from "./FooterSoft/FooterSoft";
import { RadioGroupSoft } from "./RadioGroupSoft/RadioGroupSoft";
import { SwitchSoft } from "./SwitchSoft/SwitchSoft";
import { TextFieldSoft } from "./TextFieldSoft/TextFieldSoft";
import { TextLinkSoft } from "./TextLinkSoft/TextLinkSoft";

/**
 * The ring colour the CSS resolves for an element, read from the classes the components apply.
 * A ring is drawn by one of three selectors: the element's own `:focus-visible`, React Aria's
 * `[data-focus-visible]`, or a toggle box that reads its group's `[data-focus-visible]`. A dark surface
 * overrides each kind for its descendants with `outline-color: var(--bh-ring)`, and the variable takes the
 * value set by the nearest surface, so a light surface nested inside a dark one gets its own colour back.
 * The override doubles the surface class (`&&`) so it outranks a component's own ring by specificity, not by
 * stylesheet order; only that form counts as an override here. A ring of `current` takes the text colour of the
 * nearest ancestor that sets one (ink, the page colour, when none does).
 */
const KINDS = [
  { own: /^group-data-\[focus-visible\]:outline-bh-([a-z-]+)$/, override: "[&&_[data-focus-visible]_*]:outline-[color:var(--bh-ring)]" },
  { own: /^data-\[focus-visible\]:outline-bh-([a-z-]+)$/, override: "[&&_[data-focus-visible]]:outline-[color:var(--bh-ring)]" },
  { own: /^focus-visible:outline-(?:bh-([a-z-]+)|(current))$/, override: "[&&_:focus-visible]:outline-[color:var(--bh-ring)]" },
];
const RING_VAR = /^\[--bh-ring:var\(--color-bh-([a-z-]+)\)\]$/;
const TEXT_COLOUR = /^text-bh-(ink|paper|paper-white|charcoal|muted|muted-text)$/;

const matched = (m: RegExpExecArray | null) => m?.[1] ?? m?.[2];

/** The first value `read` finds on the element or its ancestors. */
const inherited = (el: Element, read: RegExp): string | undefined => {
  for (let n: Element | null = el; n; n = n.parentElement) {
    const v = [...n.classList].map((c) => read.exec(c)?.[1]).find(Boolean);
    if (v) return v;
  }
  return undefined;
};

function ringColour(el: Element): string {
  for (const kind of KINDS) {
    const own = [...el.classList].map((c) => matched(kind.own.exec(c))).find(Boolean);
    if (!own) continue;
    const overridden = el.parentElement?.closest(`[class~="${CSS.escape(kind.override)}"]`);
    if (!overridden) return own === "current" ? (inherited(el, TEXT_COLOUR) ?? "ink") : own;
    const ring = inherited(el, RING_VAR);
    if (ring) return ring;
    throw new Error("overridden ring without a --bh-ring value");
  }
  throw new Error(`no focus ring on ${el.outerHTML.slice(0, 120)}`);
}

/** The elements that draw the ring of each control inside `scope`. */
const ringsIn = (scope: HTMLElement) =>
  [...scope.querySelectorAll("*")].filter((el) => KINDS.some((k) => [...el.classList].some((c) => k.own.test(c))));

const controls = (id: string) => (
  <div data-testid={id}>
    <SwitchSoft label="Digest" />
    <CheckboxSoft label="Terms" />
    <RadioGroupSoft label="Plan" options={[{ value: "a", label: "Monthly" }]} />
    <TextFieldSoft label="Name" />
    <TextLinkSoft href="#">More</TextLinkSoft>
  </div>
);

const colours = (ui: ReactElement, id: string) => {
  render(ui);
  const rings = ringsIn(screen.getByTestId(id));
  expect(rings.length).toBeGreaterThanOrEqual(5);
  return new Set(rings.map(ringColour));
};

it("every control in a CardSoft header rings paper", () => {
  expect(colours(<CardSoft header={controls("in")}>Body</CardSoft>, "in")).toEqual(new Set(["paper"]));
});

it("every control in a CardSoft body rings ink", () => {
  expect(colours(<CardSoft header="Head">{controls("in")}</CardSoft>, "in")).toEqual(new Set(["ink"]));
});

it("every control in FooterSoft rings paper", () => {
  expect(colours(<FooterSoft columns={[controls("in")]} />, "in")).toEqual(new Set(["paper"]));
});

describe("a CardSoft inside FooterSoft", () => {
  const nested = (slot: "header" | "body" | "footer") => (
    <FooterSoft
      columns={[
        <CardSoft header={slot === "header" ? controls("in") : "Head"} footer={slot === "footer" ? controls("in") : undefined}>
          {slot === "body" ? controls("in") : "Body"}
        </CardSoft>,
      ]}
    />
  );
  it("keeps ink rings in its light body", () => expect(colours(nested("body"), "in")).toEqual(new Set(["ink"])));
  it("keeps ink rings in its light footer", () => expect(colours(nested("footer"), "in")).toEqual(new Set(["ink"])));
  it("rings paper in its charcoal header", () => expect(colours(nested("header"), "in")).toEqual(new Set(["paper"])));
});

it("a linked CardSoft inside FooterSoft rings paper around itself, since its ring sits on the charcoal footer", () => {
  render(<FooterSoft columns={[<CardSoft href="#card" header="Read">Body</CardSoft>]} />);
  expect(ringColour(screen.getByRole("link", { name: /Read/ }))).toBe("paper");
});

it("a linked CardSoft on its own rings ink", () => {
  render(<CardSoft href="#card" header="Read">Body</CardSoft>);
  expect(ringColour(screen.getByRole("link"))).toBe("ink");
});

