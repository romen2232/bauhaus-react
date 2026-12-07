import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { MemoryRouter } from "react-router";
import { LookProvider } from "../../look/LookContext";
import { PlatformProvider } from "../../platform/PlatformContext";
import { ComponentPage } from "../ComponentPage";
import { contrastRatio } from "../pages/contrast";
import { REGISTRY } from "./index";

const entry = (slug: string) => REGISTRY.find((e) => e.slug === slug)!;
const initial = (slug: string) => Object.fromEntries(entry(slug).controls.map((c) => [c.prop, c.initial]));

describe("progress rule", () => {
  const progress = entry("progress-rule");

  test("shows a labelled progressbar at 40% and a decorative rule beside a counter", () => {
    const { container } = render(<>{progress.agnostic!.demo(initial("progress-rule"))}</>);
    expect(screen.getAllByRole("progressbar")).toHaveLength(1);
    expect(screen.getByRole("progressbar", { name: "Upload progress" })).toHaveAttribute("aria-valuenow", "40");
    expect(container.querySelector('[aria-hidden="true"].h-0\\.5')).not.toBeNull();
  });

  test("only ever passes fractions, in the snippet and the playground", () => {
    expect(progress.agnostic!.snippet).toContain("value={0.4}");
    expect(progress.agnostic!.snippet).toContain("value={3 / 5}");
    expect(progress.agnostic!.snippet).not.toMatch(/value=\{\d{2,}/);
    for (const option of progress.controls.find((c) => c.prop === "value")!.options!) expect(Number(option)).toBeLessThanOrEqual(1);
  });

  test("offers only fill colours that reach 3:1 against the track", () => {
    for (const option of progress.controls.find((c) => c.prop === "color")!.options!) {
      expect(contrastRatio(color[option as keyof typeof color], color.rule), option).toBeGreaterThanOrEqual(3);
    }
  });

  test("explains what it shows, value, the two modes and when to use something else", () => {
    render(
      <MemoryRouter>
        <LookProvider>
          <PlatformProvider>
            <ComponentPage entry={progress} />
          </PlatformProvider>
        </LookProvider>
      </MemoryRouter>,
    );
    const about = screen.getByRole("heading", { level: 2, name: "What it shows" }).closest("section")!;
    for (const text of [/from 0 to 1/, /no max prop/, /progressbar/, /Stepper/, /chart/]) expect(about).toHaveTextContent(text);
  });
});

describe("audio player demo clip", () => {
  test.each(["playful", "swiss", "soft"] as const)("%s points at an audible file shipped under the base path", (look) => {
    const { container } = render(<>{entry("audio-player").looks![look]!.demo(initial("audio-player"))}</>);
    const src = container.querySelector("audio")!.getAttribute("src")!;
    expect(src.startsWith(import.meta.env.BASE_URL)).toBe(true);
    const wav = readFileSync(resolve(import.meta.dirname, "../../../public", src.slice(import.meta.env.BASE_URL.length)));
    expect(wav.toString("ascii", 0, 4)).toBe("RIFF");
    expect(wav.toString("ascii", 36, 40)).toBe("data");
    expect(wav.readUInt16LE(34)).toBe(8);
    const samples = wav.subarray(44);
    expect(samples.length / wav.readUInt32LE(24)).toBeGreaterThanOrEqual(8);
    // 8-bit PCM is unsigned: 128 is silence.
    const peak = samples.reduce((max, s) => Math.max(max, Math.abs(s - 128)), 0);
    expect(peak).toBeGreaterThan(20);
    expect(peak).toBeLessThan(100);
  });
});
