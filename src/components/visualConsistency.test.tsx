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
import { CHECKBOX_CLASSES, FIELD_CLASSES, RADIO_CLASSES, SWITCH_CLASSES, SELECT_CLASSES } from "../lib/fields";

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

describe("Checkbox and Switch option text matches the radio option label", () => {
  it.each(["playful", "soft", "swiss"] as const)("%s class sets", (look) => {
    expect(CHECKBOX_CLASSES[look].optionLabel).toBe(RADIO_CLASSES[look].optionLabel);
    expect(SWITCH_CLASSES[look].optionLabel).toBe(RADIO_CLASSES[look].optionLabel);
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
    const look = (name.match(/Playful|Soft|Swiss/)![0].toLowerCase()) as "playful" | "soft" | "swiss";
    const optionLabel = RADIO_CLASSES[look].optionLabel;
    const el = screen.getByText(text);
    for (const token of optionLabel.split(" ")) expect(el).toHaveClass(token);
    expect(el.className).not.toContain("uppercase");
    expect(el.className).not.toContain("text-[11px]");
  });
  it("still shows the required marker", () => {
    render(<CheckboxSwiss label="Terms" isRequired />);
    expect(screen.getByText("(required)")).toBeInTheDocument();
  });
});

describe("Invalid state shows on the control", () => {
  const softRing = ["ring-2", "ring-bh-red"];
  const invalidTokens = (cls: string, prefix: string, ...names: string[]) =>
    names.every((n) => cls.split(" ").includes(`${prefix}:${n}`));

  it("Soft text fields, textarea and select trigger get a red ring", () => {
    expect(invalidTokens(FIELD_CLASSES.soft.input, "group-data-[invalid]", ...softRing)).toBe(true);
    expect(invalidTokens(FIELD_CLASSES.soft.textarea, "group-data-[invalid]", ...softRing)).toBe(true);
    expect(invalidTokens(SELECT_CLASSES.soft.trigger, "group-data-[invalid]", ...softRing)).toBe(true);
    for (const ui of [
      <TextFieldSoft label="N" isInvalid errorMessage="x" />,
      <TextAreaSoft label="N" isInvalid errorMessage="x" />,
    ]) {
      const { container, unmount } = render(ui);
      expect(container.firstElementChild).toHaveAttribute("data-invalid");
      expect(container.firstElementChild).toHaveClass("group");
      unmount();
    }
  });

  it("Soft controls get a red ring", () => {
    for (const set of [CHECKBOX_CLASSES.soft.box, SWITCH_CLASSES.soft.track, RADIO_CLASSES.soft.circle]) {
      expect(invalidTokens(set, "group-data-[invalid]", ...softRing)).toBe(true);
    }
  });
  it("Playful controls get a red border", () => {
    for (const set of [CHECKBOX_CLASSES.playful.box, SWITCH_CLASSES.playful.track, RADIO_CLASSES.playful.circle]) {
      expect(invalidTokens(set, "group-data-[invalid]", "border-bh-red")).toBe(true);
    }
  });
  it("Swiss checkbox and switch get an accent rule, the radio options get one accent rule (one accent per field)", () => {
    for (const set of [CHECKBOX_CLASSES.swiss.box, SWITCH_CLASSES.swiss.track]) {
      expect(invalidTokens(set, "group-data-[invalid]", "border-bh-accent")).toBe(true);
    }
    // The radio list draws its rule with a pseudo-element: no border, no negative margin, no layout shift.
    expect(invalidTokens(RADIO_CLASSES.swiss.options, "group-data-[invalid]", "before:bg-bh-accent")).toBe(true);
    for (const set of [CHECKBOX_CLASSES.swiss, SWITCH_CLASSES.swiss, RADIO_CLASSES.swiss]) expect(set.errorMarker).toBe("");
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
    const { track, thumb } = SWITCH_CLASSES.swiss;
    expect(track).toContain("h-7 w-12");
    expect(track).not.toContain("h-6");
    expect(track).not.toContain("w-11");
    expect(thumb).toContain("size-5");
    expect(thumb).not.toContain("rounded");
  });
});

describe("Soft placeholder keeps 4.5:1 on sand", () => {
  it("is neither the field text colour nor the plain charcoal", () => {
    expect(FIELD_CLASSES.soft.input).not.toContain("placeholder:text-bh-charcoal");
    expect(FIELD_CLASSES.soft.input).toContain("placeholder:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))]");
    expect(SELECT_CLASSES.soft.value).toContain("data-[placeholder]:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))]");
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
