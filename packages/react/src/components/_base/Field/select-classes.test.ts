import { selectPlayfulRecipe, selectSoftRecipe, selectSwissRecipe } from "@bauhaus/core";
import { describe, expect, it } from "vitest";
import { selectClasses } from "./select-classes.js";

const tokens = (s: string) => s.split(" ");

describe("selectClasses", () => {
  it("gives every slot a string and only the wrapper control and the Swiss marker are unstyled", () => {
    for (const [look, recipe] of [["playful", selectPlayfulRecipe()], ["soft", selectSoftRecipe()], ["swiss", selectSwissRecipe()]] as const) {
      const c = selectClasses(look, recipe);
      for (const slot of ["root", "label", "required", "description", "error", "errorMarker", "control", "trigger", "value", "chevron", "popover", "listbox", "option", "check", "empty"] as const) {
        expect(c[slot]).toBeTypeOf("string");
        const unstyled = (slot === "control" && look !== "playful") || (slot === "errorMarker" && look === "swiss");
        if (!unstyled) expect(c[slot]).not.toBe("");
      }
    }
  });

  it("reuses the text field surface for the Playful trigger and adds the shared layout, cursor and focus literals", () => {
    const { trigger, value } = selectClasses("playful", selectPlayfulRecipe());
    expect(tokens(trigger)).toEqual(
      expect.arrayContaining(["border-2", "border-bh-ink", "bg-bh-paper-white", "flex", "items-center", "justify-between", "text-left", "placeholder:text-bh-muted-text", "data-[focused]:shadow-bh-hard", "data-[disabled]:opacity-50", "data-[disabled]:cursor-not-allowed", "data-[focus-visible]:outline-bh-ink"]),
    );
    expect(value).toBe("data-[placeholder]:text-bh-muted-text");
  });

  it("keeps the popover's motion and trigger-width literals in every look", () => {
    for (const [look, recipe, duration] of [["playful", selectPlayfulRecipe(), "motion-safe:duration-150"], ["soft", selectSoftRecipe(), "motion-safe:duration-200"], ["swiss", selectSwissRecipe(), "motion-safe:duration-200"]] as const) {
      expect(tokens(selectClasses(look, recipe).popover)).toEqual(
        expect.arrayContaining(["min-w-(--trigger-width)", "motion-safe:transition-opacity", "data-[entering]:opacity-0", "data-[exiting]:opacity-0", duration]),
      );
    }
  });

  it("styles the popovers per look: Playful hard shadow, Soft borderless, Swiss a 1px rule", () => {
    expect(tokens(selectClasses("playful", selectPlayfulRecipe()).popover)).toEqual(expect.arrayContaining(["border-2", "border-bh-ink", "shadow-bh-hard", "bg-bh-paper-white"]));
    const soft = selectClasses("soft", selectSoftRecipe()).popover;
    expect(soft).not.toContain("shadow");
    expect(soft).not.toMatch(/(^|\s)border/);
    expect(tokens(soft)).toEqual(expect.arrayContaining(["rounded-bh-soft", "bg-bh-sand", "p-1"]));
    const swiss = selectClasses("swiss", selectSwissRecipe()).popover;
    expect(swiss).not.toContain("shadow");
    expect(tokens(swiss)).toEqual(expect.arrayContaining(["rounded-none", "border", "border-bh-rule", "bg-bh-paper-white"]));
  });

  it("signals Swiss invalid through the root group with exactly one accent token, never a plain data-invalid variant", () => {
    const { trigger, option } = selectClasses("swiss", selectSwissRecipe());
    expect(trigger).toContain("group-data-[invalid]:border-bh-accent");
    expect(trigger).not.toMatch(/(^|\s)data-\[invalid\]:/);
    expect(tokens(trigger).filter((t) => t.includes("bh-accent"))).toHaveLength(1);
    expect(option).not.toContain("bh-accent");
    expect(tokens(trigger)).toEqual(expect.arrayContaining(["border-0", "border-b", "border-bh-ink", "bg-transparent", "rounded-none"]));
  });

  it("highlights the focused option per look and emits no yellow text", () => {
    expect(selectClasses("playful", selectPlayfulRecipe()).option).toContain("data-[focused]:bg-bh-yellow");
    const soft = selectClasses("soft", selectSoftRecipe()).option;
    expect(soft).toContain("data-[focused]:bg-bh-charcoal");
    expect(soft).toContain("data-[focused]:text-bh-paper");
    for (const [look, recipe] of [["playful", selectPlayfulRecipe()], ["soft", selectSoftRecipe()], ["swiss", selectSwissRecipe()]] as const) {
      for (const v of Object.values(selectClasses(look, recipe))) expect(v).not.toMatch(/text-bh-yellow/);
    }
  });

  it("avoids muted-text on sand in Soft", () => {
    const c = selectClasses("soft", selectSoftRecipe());
    expect(c.empty).not.toContain("muted-text");
    expect(c.value).not.toContain("muted-text");
  });

  it("keeps the listbox scroll cap and focus ring", () => {
    expect(tokens(selectClasses("playful", selectPlayfulRecipe()).listbox)).toEqual(expect.arrayContaining(["max-h-64", "overflow-auto", "data-[focus-visible]:outline-bh-ink"]));
  });

  it("keeps the Playful invalid bar on the control", () => {
    expect(selectClasses("playful", selectPlayfulRecipe()).control).toContain("group-data-[invalid]:before:block");
  });
});
