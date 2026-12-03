import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import type { FillColor, SoftTone } from "../lib/palette.js";
import { classTree } from "../test/class-snapshot.js";
import { CheckboxPlayful } from "./playful/CheckboxPlayful/CheckboxPlayful.js";
import { RadioGroupPlayful } from "./playful/RadioGroupPlayful/RadioGroupPlayful.js";
import { SelectPlayful } from "./playful/SelectPlayful/SelectPlayful.js";
import { SwitchPlayful } from "./playful/SwitchPlayful/SwitchPlayful.js";
import { TextAreaPlayful } from "./playful/TextAreaPlayful/TextAreaPlayful.js";
import { TextFieldPlayful } from "./playful/TextFieldPlayful/TextFieldPlayful.js";
import { CheckboxSoft } from "./soft/CheckboxSoft/CheckboxSoft.js";
import { RadioGroupSoft } from "./soft/RadioGroupSoft/RadioGroupSoft.js";
import { SelectSoft } from "./soft/SelectSoft/SelectSoft.js";
import { SwitchSoft } from "./soft/SwitchSoft/SwitchSoft.js";
import { TextAreaSoft } from "./soft/TextAreaSoft/TextAreaSoft.js";
import { TextFieldSoft } from "./soft/TextFieldSoft/TextFieldSoft.js";
import { CheckboxSwiss } from "./swiss/CheckboxSwiss/CheckboxSwiss.js";
import { RadioGroupSwiss } from "./swiss/RadioGroupSwiss/RadioGroupSwiss.js";
import { SelectSwiss } from "./swiss/SelectSwiss/SelectSwiss.js";
import { SwitchSwiss } from "./swiss/SwitchSwiss/SwitchSwiss.js";
import { TextAreaSwiss } from "./swiss/TextAreaSwiss/TextAreaSwiss.js";
import { TextFieldSwiss } from "./swiss/TextFieldSwiss/TextFieldSwiss.js";

// Safety net for the 0.8 forms work: every element's class set must not change.
// The whole document body is snapshotted so the portaled Select popover is included.
const FILLS: FillColor[] = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"];
const TONES: SoftTone[] = ["red", "yellow", "blue", "neutral"];
const LOOKS = ["Playful", "Soft", "Swiss"] as const;
type Look = (typeof LOOKS)[number];
const TYPES = ["text", "email", "password", "search", "url", "tel"] as const;

type Case = [string, ReactElement];
const run = (title: string, cases: Case[]) =>
  describe(`web ${title} class output (characterization)`, () => {
    it.each(cases)("%s", (_name, ui) => {
      render(ui);
      expect(classTree(document.body)).toMatchSnapshot();
    });
  });

const TextField = { Playful: TextFieldPlayful, Soft: TextFieldSoft, Swiss: TextFieldSwiss };
const TextArea = { Playful: TextAreaPlayful, Soft: TextAreaSoft, Swiss: TextAreaSwiss };
const Checkbox = { Playful: CheckboxPlayful, Soft: CheckboxSoft, Swiss: CheckboxSwiss };
const Switch = { Playful: SwitchPlayful, Soft: SwitchSoft, Swiss: SwitchSwiss };
const RadioGroup = { Playful: RadioGroupPlayful, Soft: RadioGroupSoft, Swiss: RadioGroupSwiss };
const Select = { Playful: SelectPlayful, Soft: SelectSoft, Swiss: SelectSwiss };

const common = [
  ["default", {}],
  ["invalid", { isInvalid: true, errorMessage: "Bad" }],
  ["disabled", { isDisabled: true }],
  ["required", { isRequired: true }],
  ["hidden label", { hideLabel: true }],
  ["description", { description: "Help" }],
] as const;

const options = [
  { value: "a", label: "One" },
  { value: "b", label: "Two", isDisabled: true },
  { value: "c", label: "Three" },
];
const items = [
  { id: "a", label: "One" },
  { id: "b", label: "Two" },
  { id: "c", label: "Three", isDisabled: true },
];

// --- TextField
{
  const cases: Case[] = [];
  for (const look of LOOKS) {
    const C = TextField[look];
    for (const [name, p] of common) cases.push([`TextField ${look} ${name}`, <C label="Name" {...p} />]);
    for (const type of TYPES) cases.push([`TextField ${look} type ${type}`, <C label="Name" type={type} />]);
  }
  run("TextField", cases);
}

// --- TextArea
{
  const cases: Case[] = [];
  for (const look of LOOKS) {
    const C = TextArea[look];
    for (const [name, p] of common) cases.push([`TextArea ${look} ${name}`, <C label="Notes" {...p} />]);
    cases.push([`TextArea ${look} rows 5`, <C label="Notes" rows={5} />]);
  }
  run("TextArea", cases);
}

// --- Checkbox
{
  const cases: Case[] = [];
  for (const look of LOOKS) {
    const C = Checkbox[look];
    for (const [name, p] of common) cases.push([`Checkbox ${look} ${name}`, <C label="Agree" {...p} />]);
    cases.push([`Checkbox ${look} checked`, <C label="Agree" defaultSelected />]);
    cases.push([`Checkbox ${look} indeterminate`, <C label="Agree" isIndeterminate />]);
  }
  for (const color of FILLS)
    cases.push([`Checkbox Playful color ${color} checked`, <CheckboxPlayful label="Agree" color={color} defaultSelected />]);
  for (const tone of TONES)
    cases.push([`Checkbox Soft tone ${tone} checked`, <CheckboxSoft label="Agree" tone={tone} defaultSelected />]);
  run("Checkbox", cases);
}

// --- Switch
{
  const cases: Case[] = [];
  for (const look of LOOKS) {
    const C = Switch[look];
    for (const [name, p] of common) cases.push([`Switch ${look} ${name}`, <C label="Alerts" {...p} />]);
    cases.push([`Switch ${look} checked`, <C label="Alerts" defaultSelected />]);
  }
  for (const color of FILLS)
    cases.push([`Switch Playful color ${color} checked`, <SwitchPlayful label="Alerts" color={color} defaultSelected />]);
  for (const tone of TONES)
    cases.push([`Switch Soft tone ${tone} checked`, <SwitchSoft label="Alerts" tone={tone} defaultSelected />]);
  run("Switch", cases);
}

// --- RadioGroup
{
  const cases: Case[] = [];
  for (const look of LOOKS) {
    const C = RadioGroup[look];
    for (const [name, p] of common)
      cases.push([`RadioGroup ${look} ${name}`, <C label="Via" options={options} defaultValue="a" {...p} />]);
    for (const orientation of ["vertical", "horizontal"] as const)
      cases.push([
        `RadioGroup ${look} ${orientation}`,
        <C label="Via" options={options} defaultValue="a" orientation={orientation} />,
      ]);
  }
  for (const color of FILLS)
    cases.push([
      `RadioGroup Playful color ${color} checked`,
      <RadioGroupPlayful label="Via" options={options} defaultValue="a" color={color} />,
    ]);
  for (const tone of TONES)
    cases.push([
      `RadioGroup Soft tone ${tone} checked`,
      <RadioGroupSoft label="Via" options={options} defaultValue="a" tone={tone} />,
    ]);
  run("RadioGroup", cases);
}

// --- Select
describe("web Select class output (characterization)", () => {
  const closed: Case[] = [];
  for (const look of LOOKS) {
    const C = Select[look];
    for (const [name, p] of common) closed.push([`Select ${look} ${name}`, <C label="Fruit" items={items} {...p} />]);
    closed.push([`Select ${look} closed placeholder`, <C label="Fruit" items={items} placeholder="Pick one" />]);
    closed.push([`Select ${look} closed selected`, <C label="Fruit" items={items} selectedKey="b" />]);
  }
  it.each(closed)("%s", (_name, ui) => {
    render(ui);
    expect(classTree(document.body)).toMatchSnapshot();
  });

  const open = (look: Look, list: typeof items, name: string) =>
    it(`Select ${look} ${name}`, async () => {
      const C = Select[look];
      render(<C label="Fruit" items={list} selectedKey="b" />);
      await userEvent.click(screen.getByRole("button", { name: /Fruit/ }));
      await screen.findByRole("listbox");
      expect(classTree(document.body)).toMatchSnapshot();
    });
  for (const look of LOOKS) {
    open(look, items, "open selected b, c disabled");
    open(look, [], "open empty");
  }
});
