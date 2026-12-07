import { describe, expect, it } from "vitest";
import { checkboxSoftRecipe } from "../checkbox/recipe-soft.ts";
import { radioGroupSoftRecipe } from "../radio-group/recipe-soft.ts";
import { selectSoftRecipe } from "../select/recipe-soft.ts";
import { switchSoftRecipe } from "../switch/recipe-soft.ts";
import { textAreaSoftRecipe } from "../text-area/recipe-soft.ts";
import { textFieldSoftRecipe } from "../text-field/recipe-soft.ts";
import { optionLabelRecipe, textFieldPartsRecipe } from "./parts.ts";

const soft = {
  checkbox: checkboxSoftRecipe({ tone: "neutral" }),
  switch: switchSoftRecipe({ tone: "neutral" }),
  radioGroup: radioGroupSoftRecipe({ tone: "neutral" }),
  textField: textFieldSoftRecipe(),
  textArea: textAreaSoftRecipe(),
  select: selectSoftRecipe(),
};

describe("Soft labels take the colour of the ground they sit on", () => {
  it.each(Object.entries(soft))("%s sets no colour on its label or error", (_, recipe) => {
    expect(recipe.label.box.fg).toBeUndefined();
    expect(recipe.error.box.fg).toBeUndefined();
    if ("optionLabel" in recipe) expect(recipe.optionLabel.box.fg).toBeUndefined();
  });

  it("leaves Playful and Swiss labels as they were", () => {
    expect(optionLabelRecipe("playful").box.fg).toBe("ink");
    expect(optionLabelRecipe("swiss").box.fg).toBe("ink");
    expect(textFieldPartsRecipe("playful").label.box.fg).toBe("ink");
    expect(textFieldPartsRecipe("swiss").label.box.fg).toBe("mutedText");
  });
});
