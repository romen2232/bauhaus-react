import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import type { FillColor, SoftTone } from "../lib/palette.js";
import { ButtonPlayful } from "./playful/ButtonPlayful/ButtonPlayful.js";
import { ButtonSoft } from "./soft/ButtonSoft/ButtonSoft.js";
import { ButtonSwiss } from "./swiss/ButtonSwiss/ButtonSwiss.js";

// Safety net for the 0.8 recipe refactor: the class set of every Button state must not change.
const VARIANTS = ["solid", "outline", "color"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const FILLS: FillColor[] = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"];
const TONES: SoftTone[] = ["red", "yellow", "blue", "neutral"];

const classesOf = (el: Element) => [...new Set(el.className.split(/\s+/).filter(Boolean))].sort();

type Case = [string, ReactElement];
const cases: Case[] = [];
for (const variant of VARIANTS)
  for (const size of SIZES)
    for (const disabled of [false, true])
      for (const link of [false, true]) {
        const extra = link ? { href: "/x" } : {};
        const tag = `${variant}/${size}/${disabled ? "disabled" : "enabled"}/${link ? "link" : "button"}`;
        const colors = variant === "color" ? FILLS : [undefined];
        for (const color of colors)
          cases.push([
            `ButtonPlayful ${tag}${color ? `/${color}` : ""}`,
            <ButtonPlayful variant={variant} size={size} color={color} disabled={disabled} {...extra}>
              Go
            </ButtonPlayful>,
          ]);
        const tones = variant === "color" ? TONES : [undefined];
        for (const tone of tones)
          cases.push([
            `ButtonSoft ${tag}${tone ? `/${tone}` : ""}`,
            <ButtonSoft variant={variant} size={size} tone={tone} disabled={disabled} {...extra}>
              Go
            </ButtonSoft>,
          ]);
        cases.push([
          `ButtonSwiss ${tag}`,
          <ButtonSwiss variant={variant} size={size} disabled={disabled} {...extra}>
            Go
          </ButtonSwiss>,
        ]);
      }

describe("web Button class output (characterization)", () => {
  it.each(cases)("%s", (_name, ui) => {
    const { container } = render(ui);
    expect(classesOf(container.firstElementChild as Element)).toMatchSnapshot();
  });
});
