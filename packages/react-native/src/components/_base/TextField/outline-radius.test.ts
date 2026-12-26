import { outlineRadius } from "./outline-radius";

describe("outline radius", () => {
  it("copies every corner the input rounds", () => {
    const corners = { borderTopLeftRadius: 1, borderTopRightRadius: 2, borderBottomLeftRadius: 3, borderBottomRightRadius: 4 };
    expect(outlineRadius({ ...corners, borderWidth: 1 }, {})).toEqual(corners);
  });

  it("leaves a control that already has a radius alone", () => {
    expect(outlineRadius({ borderRadius: 24 }, { borderRadius: 4 })).toEqual({});
    expect(outlineRadius({ borderRadius: 24 }, { borderTopLeftRadius: 4 })).toEqual({});
  });
});
