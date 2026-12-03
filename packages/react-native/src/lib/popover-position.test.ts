import { placePopover } from "./popover-position";

const anchor = { x: 10, y: 100, width: 200, height: 44 };

describe("placePopover", () => {
  it("opens below the anchor, a gap under it, as wide as the anchor", () => {
    expect(placePopover({ anchor, windowHeight: 800, listHeight: 200, gap: 8 })).toEqual({ position: "absolute", left: 10, top: 152, minWidth: 200 });
  });

  it("flips above when the room below is smaller than the list and there is more room above", () => {
    expect(placePopover({ anchor: { ...anchor, y: 600 }, windowHeight: 700, listHeight: 200, gap: 8 })).toEqual({ position: "absolute", left: 10, bottom: 108, minWidth: 200 });
  });

  it("stays below when the list fits exactly", () => {
    expect(placePopover({ anchor, windowHeight: 352, listHeight: 200, gap: 8 })).toMatchObject({ top: 152 });
  });

  it("stays below when neither side fits but below has more room", () => {
    expect(placePopover({ anchor: { ...anchor, y: 100 }, windowHeight: 300, listHeight: 500, gap: 8 })).toMatchObject({ top: 152 });
  });

  it("falls back to the top left of the window while the anchor is unmeasured", () => {
    expect(placePopover({ anchor: null, windowHeight: 800, listHeight: 200, gap: 8 })).toEqual({ position: "absolute", left: 0, top: 0 });
  });
});
