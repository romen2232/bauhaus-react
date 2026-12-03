import { expect, it } from "vitest";
import { OVERLAY_MOTION } from "./motion.ts";

it("carries today's per-look motion values", () => {
  expect(OVERLAY_MOTION.playful).toEqual({ durationMs: 150, fromY: -12, fade: true });
  expect(OVERLAY_MOTION.soft).toEqual({ durationMs: 200, fromY: 8, fade: true });
  expect(OVERLAY_MOTION.swiss).toEqual({ durationMs: 200, fromY: 0, fade: true });
});
