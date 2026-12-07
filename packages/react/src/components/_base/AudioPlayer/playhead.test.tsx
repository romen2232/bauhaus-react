import { render, screen } from "@testing-library/react";
import { AudioPlayerPlayful } from "../../playful/AudioPlayerPlayful/AudioPlayerPlayful";
import { AudioPlayerSoft } from "../../soft/AudioPlayerSoft/AudioPlayerSoft";
import { AudioPlayerSwiss } from "../../swiss/AudioPlayerSwiss/AudioPlayerSwiss";

// jsdom has no layout, so the vertical centres are computed from the spacing utilities (1 step = 4px).
const TRACK = 24;

/** Value of the first class matching `prefix-<value>`, in px; `1/2` is half the track, `px` is 1. */
function px(classes: string[], prefix: string): number {
  const found = classes.find((c) => c.startsWith(`${prefix}-`));
  if (!found) throw new Error(`no ${prefix}-* class in ${classes.join(" ")}`);
  const value = found.slice(prefix.length + 1);
  return value === "1/2" ? TRACK / 2 : value === "px" ? 1 : Number(value) * 4;
}

it.each([
  ["Playful", AudioPlayerPlayful],
  ["Swiss", AudioPlayerSwiss],
  ["Soft", AudioPlayerSoft],
])("%s centres the playhead on the seek bar", (_look, Player) => {
  render(<Player src="t.mp3" title="T" />);
  // input -> VisuallyHidden wrapper -> thumb
  const thumb = screen.getByRole("slider", { name: "Seek" }).parentElement!.parentElement!;
  const thumbClasses = [...thumb.classList];
  const trackClasses = [...thumb.parentElement!.classList];
  const bar = trackClasses.filter((c) => c.startsWith("before:")).map((c) => c.slice("before:".length));

  const thumbShift = thumbClasses.includes("-translate-y-1/2") ? px(thumbClasses, "size") / 2 : 0;
  const thumbCentre = px(thumbClasses, "top") - thumbShift + px(thumbClasses, "size") / 2;
  const barShift = bar.includes("-translate-y-1/2") ? px(bar, "h") / 2 : 0;
  const barCentre = px(bar, "top") - barShift + px(bar, "h") / 2;

  expect(px(trackClasses, "h")).toBe(TRACK);
  // Half a pixel of tolerance: a 1px hairline cannot share a whole-pixel centre.
  expect(Math.abs(thumbCentre - barCentre)).toBeLessThanOrEqual(0.5);
});
