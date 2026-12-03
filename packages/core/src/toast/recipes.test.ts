import { TEXT_ON } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { toastPlayfulRecipe } from "./recipe-playful.ts";
import { toastSoftRecipe } from "./recipe-soft.ts";
import { toastSwissRecipe } from "./recipe-swiss.ts";

describe("toast recipes", () => {
  it("Playful fills with the colour and its readable text colour on the hard shadow", () => {
    const r = toastPlayfulRecipe({ color: "yellow" });
    expect(r.toast.box.bg).toBe("yellow");
    expect(r.toast.box.fg).toBe(TEXT_ON.yellow);
    expect(r.toast.shadow).toBe("hard");
  });
  it("Soft is a charcoal pill whose marker takes the tone, paper for neutral", () => {
    expect(toastSoftRecipe({ tone: "red" }).marker.box.bg).toBe("red");
    expect(toastSoftRecipe({ tone: "neutral" }).marker.box.bg).toBe("paper");
    expect(toastSoftRecipe({ tone: "blue" }).toast.box).toMatchObject({ bg: "charcoal", radius: "full" });
  });
  it("Swiss has a top rule only and an underlined action", () => {
    const r = toastSwissRecipe();
    expect(r.toast.box.borderSide).toBe("top");
    expect(r.action.box.underline).toEqual({ thickness: 1, offset: 4 });
  });
});
