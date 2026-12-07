import { describe, expect, it } from "vitest";
import { playfulToastTone, softToastTone } from "./tone.ts";

describe("toast tone fallbacks", () => {
  it("Playful keeps a fill colour and falls back to blue for a Soft-only or unknown tone", () => {
    expect(playfulToastTone("pink")).toBe("pink");
    expect(playfulToastTone("neutral")).toBe("blue");
    expect(playfulToastTone(undefined)).toBe("blue");
    expect(playfulToastTone("toString")).toBe("blue");
  });

  it("Soft keeps a Soft tone and falls back to neutral for a Playful-only or unknown tone", () => {
    expect(softToastTone("red")).toBe("red");
    expect(softToastTone("pink")).toBe("neutral");
    expect(softToastTone(undefined)).toBe("neutral");
    expect(softToastTone("toString")).toBe("neutral");
  });
});
