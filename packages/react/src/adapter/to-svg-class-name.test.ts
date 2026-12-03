import { describe, expect, it } from "vitest";
import { CHART_CLASSES } from "../lib/chartClasses.js";
import { toSvgClassName } from "./to-svg-class-name.js";

const set = (s: string) => s.split(/\s+/).filter(Boolean).sort();

describe("toSvgClassName", () => {
  it("maps fills to literal classes", () => {
    expect(toSvgClassName({ fill: "ink" })).toBe("fill-bh-ink");
    expect(toSvgClassName({ fill: "accent" })).toBe("fill-bh-accent");
    expect(toSvgClassName({ fill: "none" })).toBe("fill-none");
    expect(toSvgClassName({ fill: "current" })).toBe("fill-current");
  });

  it("maps fill alpha", () => {
    expect(toSvgClassName({ fill: "charcoal", fillAlpha: 80 })).toBe("fill-bh-charcoal/80");
    expect(toSvgClassName({ fill: "charcoal", fillAlpha: 65 })).toBe("fill-bh-charcoal/65");
    expect(toSvgClassName({ fill: "charcoal", fillAlpha: 10 })).toBe("fill-bh-charcoal/10");
  });

  it("maps strokes and widths to today's literals", () => {
    expect(set(toSvgClassName({ stroke: "ink", strokeWidth: 7 }))).toEqual(["stroke-[7px]", "stroke-bh-ink"]);
    expect(toSvgClassName({ strokeWidth: 3 })).toBe("stroke-[3px]");
    expect(toSvgClassName({ strokeWidth: 1 })).toBe("stroke-1");
    expect(toSvgClassName({ strokeWidth: 2 })).toBe("stroke-2");
  });

  it("maps dashes", () => {
    expect(toSvgClassName({ dash: "6 4" })).toBe("[stroke-dasharray:6_4]");
    expect(toSvgClassName({ dash: "1 4" })).toBe("[stroke-dasharray:1_4]");
  });

  it("reproduces each look's tick classes", () => {
    expect(set(toSvgClassName({ fill: "mutedText", font: "grotesk", fontSize: 11, fontWeight: "normal" }))).toEqual(set(CHART_CLASSES.swiss.tick));
    expect(set(toSvgClassName({ fill: "ink", font: "body", fontSize: 11, fontWeight: "semibold" }))).toEqual(set(CHART_CLASSES.playful.tick));
    expect(set(toSvgClassName({ fill: "charcoal", font: "display", fontSize: 30, fontWeight: "black" }))).toEqual(
      set("fill-bh-charcoal font-bh-display text-3xl font-black"),
    );
  });
});
