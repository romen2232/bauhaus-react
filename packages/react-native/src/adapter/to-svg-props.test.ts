import { familyOf, hexOf } from "./style-map";
import { toSvgProps } from "./to-svg-props";

describe("toSvgProps", () => {
  it("maps fills", () => {
    expect(toSvgProps({ fill: "accent" }).fill).toBe(hexOf("accent"));
    expect(toSvgProps({ fill: "none" }).fill).toBe("none");
    expect(toSvgProps({ fill: "current" }).fill).toBe("currentColor");
  });

  it("maps fill alpha to fillOpacity", () => {
    expect(toSvgProps({ fill: "charcoal", fillAlpha: 65 })).toEqual({ fill: hexOf("charcoal"), fillOpacity: 0.65 });
  });

  it("maps strokes and dashes", () => {
    expect(toSvgProps({ stroke: "ink", strokeWidth: 7, dash: "1 4" })).toEqual({
      stroke: hexOf("ink"),
      strokeWidth: 7,
      strokeDasharray: "1 4",
    });
  });

  it("maps text", () => {
    expect(toSvgProps({ fill: "ink", font: "display", fontSize: 30, fontWeight: "black" })).toMatchObject({
      fontFamily: familyOf("display", "black"),
      fontSize: 30,
    });
    expect(toSvgProps({ font: "body", fontSize: 11, fontWeight: "semibold" }).fontFamily).toBe(familyOf("body", "bold"));
    expect(toSvgProps({ font: "grotesk", fontSize: 11 }).fontFamily).toBe(familyOf("grotesk", "normal"));
  });

  it("omits what is not set", () => {
    expect(toSvgProps({})).toEqual({});
  });
});
