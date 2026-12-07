import { TEXT_ON } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { toastPlayfulRecipe } from "./recipe-playful.ts";
import { toastSoftRecipe } from "./recipe-soft.ts";
import { toastSwissRecipe } from "./recipe-swiss.ts";

describe("toast recipes", () => {
  it("Playful fills with the colour and its readable text colour on the hard shadow", () => {
    const r = toastPlayfulRecipe({ tone: "yellow" });
    expect(r.toast.box.bg).toBe("yellow");
    expect(r.toast.box.fg).toBe(TEXT_ON.yellow);
    expect(r.toast.shadow).toBe("hard");
  });
  it("Soft is a charcoal pill whose marker takes the tone, paper for neutral", () => {
    expect(toastSoftRecipe({ tone: "red" }).marker.box.bg).toBe("red");
    expect(toastSoftRecipe({ tone: "neutral" }).marker.box.bg).toBe("paper");
    expect(toastSoftRecipe({ tone: "blue" }).toast.box).toMatchObject({ bg: "charcoal", radius: "full" });
  });
  it("Swiss has a 2px ink top rule over a 1px rule frame and an underlined action", () => {
    const r = toastSwissRecipe();
    expect(r.toast.box.ruleTop).toEqual({ width: 2, color: "ink" });
    expect(r.toast.box.border).toEqual({ width: 1, color: "rule" });
    expect(r.toast.box.borderSide).toBe("notTop");
    expect(r.action.box.underline).toEqual({ thickness: 1, offset: 4 });
  });
});

it.each([
  ["Playful", toastPlayfulRecipe({ tone: "blue" })],
  ["Swiss", toastSwissRecipe()],
  ["Soft", toastSoftRecipe({ tone: "neutral" })],
])("%s insets the controls from the end edge by the content padding", (_, r) => {
  expect(r.controls.box).toMatchObject({ layout: "row", gap: 3, pe: r.content.box.px });
});
