import type { ReactElement } from "react";
import { render, screen } from "@testing-library/react";
import { ButtonSoft } from "./soft/ButtonSoft/ButtonSoft";
import { IconButtonSoft } from "./soft/IconButtonSoft/IconButtonSoft";
import { ButtonPlayful } from "./playful/ButtonPlayful/ButtonPlayful";
import { CheckboxPlayful } from "./playful/CheckboxPlayful/CheckboxPlayful";
import { CheckboxSoft } from "./soft/CheckboxSoft/CheckboxSoft";
import { CheckboxSwiss } from "./swiss/CheckboxSwiss/CheckboxSwiss";
import { SwitchPlayful } from "./playful/SwitchPlayful/SwitchPlayful";
import { SwitchSoft } from "./soft/SwitchSoft/SwitchSoft";
import { SwitchSwiss } from "./swiss/SwitchSwiss/SwitchSwiss";
import { RadioGroupPlayful } from "./playful/RadioGroupPlayful/RadioGroupPlayful";
import { RadioGroupSoft } from "./soft/RadioGroupSoft/RadioGroupSoft";
import { RadioGroupSwiss } from "./swiss/RadioGroupSwiss/RadioGroupSwiss";
import { TextFieldSoft } from "./soft/TextFieldSoft/TextFieldSoft";
import { TextAreaSoft } from "./soft/TextAreaSoft/TextAreaSoft";
import {
  checkboxPlayfulRecipe,
  checkboxSoftRecipe,
  checkboxSwissRecipe,
  radioGroupPlayfulRecipe,
  radioGroupSoftRecipe,
  radioGroupSwissRecipe,
  selectSoftRecipe,
  switchPlayfulRecipe,
  switchSoftRecipe,
  switchSwissRecipe,
  textFieldSoftRecipe,
} from "@bauhaus/core";
import { toClassName } from "../adapter/to-class-name";
import { radioGroupClasses } from "./_base/Field/radio-classes";
import { selectClasses } from "./_base/Field/select-classes";
import { textFieldClasses } from "./_base/Field/text-field-classes";
import { switchClasses } from "./_base/Field/toggle-classes";

const hasHover = (el: Element) => /(^|\s)(motion-safe:)?hover:/.test(el.className);

describe("Soft buttons do not tint on hover while disabled", () => {
  it("ButtonSoft", () => {
    const { rerender } = render(<ButtonSoft>Go</ButtonSoft>);
    expect(hasHover(screen.getByRole("button"))).toBe(true);
    rerender(<ButtonSoft disabled>Go</ButtonSoft>);
    expect(hasHover(screen.getByRole("button"))).toBe(false);
  });
  it.each(["solid", "outline", "color"] as const)("ButtonSoft %s disabled", (variant) => {
    render(<ButtonSoft variant={variant} disabled>Go</ButtonSoft>);
    expect(hasHover(screen.getByRole("button"))).toBe(false);
  });
  it.each(["solid", "outline"] as const)("IconButtonSoft %s", (variant) => {
    const { unmount } = render(<IconButtonSoft aria-label="Add" variant={variant}>+</IconButtonSoft>);
    expect(hasHover(screen.getByRole("button"))).toBe(true);
    unmount();
    render(<IconButtonSoft aria-label="Add" variant={variant} disabled>+</IconButtonSoft>);
    expect(hasHover(screen.getByRole("button"))).toBe(false);
  });
  it("keeps the Playful reference behaviour", () => {
    render(<ButtonPlayful disabled>Go</ButtonPlayful>);
    expect(screen.getByRole("button").className).not.toContain("hover:");
  });
});

const LOOKS = ["playful", "soft", "swiss"] as const;
const OPTION_LABEL = { playful: "font-bh-body text-base text-bh-ink", soft: "font-bh-body text-base text-bh-ink", swiss: "font-bh-grotesk text-base text-bh-ink" };

describe("Checkbox and Switch option text matches the radio option label", () => {
  it.each(LOOKS)("%s recipes share the radio option label", (look) => {
    const radio = { playful: radioGroupPlayfulRecipe({ color: "yellow" }), soft: radioGroupSoftRecipe({ tone: "neutral" }), swiss: radioGroupSwissRecipe() }[look];
    const checkbox = { playful: checkboxPlayfulRecipe({ color: "yellow" }), soft: checkboxSoftRecipe({ tone: "neutral" }), swiss: checkboxSwissRecipe() }[look];
    const toggle = { playful: switchPlayfulRecipe({ color: "yellow" }), soft: switchSoftRecipe({ tone: "neutral" }), swiss: switchSwissRecipe() }[look];
    expect(checkbox.optionLabel).toEqual(radio.optionLabel);
    expect(toggle.optionLabel).toEqual(radio.optionLabel);
    expect(toClassName(radio.optionLabel).split(" ").sort()).toEqual(OPTION_LABEL[look].split(" ").sort());
  });
  const rendered: [string, ReactElement, string][] = [
    ["CheckboxPlayful", <CheckboxPlayful label="Terms" />, "Terms"],
    ["CheckboxSoft", <CheckboxSoft label="Terms" />, "Terms"],
    ["CheckboxSwiss", <CheckboxSwiss label="Terms" />, "Terms"],
    ["SwitchPlayful", <SwitchPlayful label="Alerts" />, "Alerts"],
    ["SwitchSoft", <SwitchSoft label="Alerts" />, "Alerts"],
    ["SwitchSwiss", <SwitchSwiss label="Alerts" />, "Alerts"],
  ];
  it.each(rendered)("%s renders the option label style", (name, ui, text) => {
    render(ui);
    const look = name.match(/Playful|Soft|Swiss/)![0].toLowerCase() as (typeof LOOKS)[number];
    const el = screen.getByText(text);
    for (const token of OPTION_LABEL[look].split(" ")) expect(el).toHaveClass(token);
    expect(el.className).not.toContain("uppercase");
    expect(el.className).not.toContain("text-[11px]");
  });
  it("still shows the required marker", () => {
    render(<CheckboxSwiss label="Terms" isRequired />);
    expect(screen.getByText("(required)")).toBeInTheDocument();
  });
});

describe("Invalid state shows on the control", () => {
  const has = (cls: string, ...tokens: string[]) => tokens.every((t) => cls.split(" ").includes(t));
  const SOFT_RING = ["group-data-[invalid]:ring-2", "group-data-[invalid]:ring-bh-red"];

  it("Soft text fields and textareas get a red ring from their own invalid state", () => {
    for (const ui of [<TextFieldSoft label="N" isInvalid errorMessage="x" />, <TextAreaSoft label="N" isInvalid errorMessage="x" />]) {
      const { unmount } = render(ui);
      const input = screen.getByRole("textbox");
      expect(has(input.className, "data-[invalid]:ring-2", "data-[invalid]:ring-bh-red")).toBe(true);
      expect(input).toHaveAttribute("data-invalid");
      unmount();
    }
  });
  it("the Soft select trigger gets a red ring from its group", () => {
    expect(has(selectClasses("soft", selectSoftRecipe()).trigger, ...SOFT_RING)).toBe(true);
  });
  it("Soft controls get a red ring", () => {
    const { container: c } = render(<CheckboxSoft label="T" />);
    const { container: s } = render(<SwitchSoft label="T" />);
    const { container: r } = render(<RadioGroupSoft label="T" options={[{ value: "a", label: "A" }]} />);
    for (const el of [c, s, r]) expect(has(el.querySelector("[aria-hidden]")!.className, ...SOFT_RING)).toBe(true);
  });
  it("Playful controls get a red border", () => {
    const { container: c } = render(<CheckboxPlayful label="T" />);
    const { container: s } = render(<SwitchPlayful label="T" />);
    const { container: r } = render(<RadioGroupPlayful label="T" options={[{ value: "a", label: "A" }]} />);
    for (const el of [c, s, r]) expect(el.querySelector("[aria-hidden]")!.className).toContain("group-data-[invalid]:border-bh-red");
  });
  it("Swiss checkbox and switch get an accent rule, the radio options get one accent rule (one accent per field)", () => {
    const { container: c } = render(<CheckboxSwiss label="T" />);
    const { container: s } = render(<SwitchSwiss label="T" />);
    for (const el of [c, s]) expect(el.querySelector("[aria-hidden]")!.className).toContain("group-data-[invalid]:border-bh-accent");
    // The radio list draws its rule with a pseudo-element: no border, no negative margin, no layout shift.
    const classes = radioGroupClasses(radioGroupSwissRecipe());
    expect(has(classes.options, "relative", "pl-3", "group-data-[invalid]:before:bg-bh-accent")).toBe(true);
    expect(classes.circle).not.toContain("accent");
    for (const r of [checkboxSwissRecipe(), switchSwissRecipe(), radioGroupSwissRecipe()]) expect(toClassName(r.errorMarker)).toBe("");
  });

  it.each([
    ["checkbox", <CheckboxPlayful label="T" isInvalid errorMessage="x" />],
    ["checkbox soft", <CheckboxSoft label="T" isInvalid errorMessage="x" />],
    ["checkbox swiss", <CheckboxSwiss label="T" isInvalid errorMessage="x" />],
    ["switch", <SwitchPlayful label="T" isInvalid errorMessage="x" />],
    ["switch soft", <SwitchSoft label="T" isInvalid errorMessage="x" />],
    ["switch swiss", <SwitchSwiss label="T" isInvalid errorMessage="x" />],
    ["radio", <RadioGroupPlayful label="T" options={[{ value: "a", label: "A" }]} isInvalid errorMessage="x" />],
    ["radio soft", <RadioGroupSoft label="T" options={[{ value: "a", label: "A" }]} isInvalid errorMessage="x" />],
    ["radio swiss", <RadioGroupSwiss label="T" options={[{ value: "a", label: "A" }]} isInvalid errorMessage="x" />],
  ] as [string, ReactElement][])("%s: the group ancestor of the box carries data-invalid", (_n, ui) => {
    const { container } = render(ui);
    const box = container.querySelector("[aria-hidden]")!;
    const group = box.closest(".group");
    expect(group).not.toBeNull();
    expect(group).toHaveAttribute("data-invalid");
  });
});

describe("Swiss switch matches the Playful and Soft track size", () => {
  it("track is h-7 w-12 and the thumb stays a square", () => {
    const { track, thumb } = switchClasses("swiss", switchSwissRecipe());
    expect(track.split(" ")).toEqual(expect.arrayContaining(["h-7", "w-12"]));
    expect(track).not.toContain("h-6");
    expect(track).not.toContain("w-11");
    expect(thumb).toContain("size-5");
    expect(thumb).not.toContain("rounded");
  });
});

const MIX = "color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))";
describe("Soft placeholder keeps 4.5:1 on sand", () => {
  it("is neither the field text colour nor the plain charcoal", () => {
    const input = textFieldClasses("soft", textFieldSoftRecipe()).input;
    expect(input).not.toContain("placeholder:text-bh-charcoal");
    expect(input).toContain(`placeholder:text-[${MIX}]`);
    expect(selectClasses("soft", selectSoftRecipe()).value).toContain(`data-[placeholder]:text-[${MIX}]`);
  });
});

const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const lum = ([r, g, b]: number[]) => {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r!) + 0.7152 * f(g!) + 0.0722 * f(b!);
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(hex(a)), lum(hex(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

describe("contrast helpers behind the token choices", () => {
  it("Soft placeholder mix reaches 4.5:1 on sand", () => {
    const mix = hex("#464646").map((v, i) => Math.round(v * 0.85 + hex("#f5cf8a")[i]! * 0.15));
    const mixed = `#${mix.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
    expect(ratio(mixed, "#f5cf8a")).toBeGreaterThanOrEqual(4.5);
    // bh-muted-text does not reach it, which is why it is not used.
    expect(ratio("#6e6a64", "#f5cf8a")).toBeLessThan(4.5);
  });
  it("Swiss series tones keep clear steps between neighbours", () => {
    expect(ratio("#111111", "#6e6a64")).toBeGreaterThanOrEqual(3);
    expect(ratio("#6e6a64", "#b5b5b5")).toBeGreaterThanOrEqual(2.5);
    // The old ink / charcoal pair that this replaced.
    expect(ratio("#111111", "#464646")).toBeLessThan(2.1);
  });
});
