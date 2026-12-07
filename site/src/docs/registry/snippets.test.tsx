import { HEX } from "bauhaus-react";
import { render, screen } from "@testing-library/react";
import { REGISTRY } from "./index";
import { DEMO_IMAGE } from "./helpers";
import type { SingleLook } from "../../look/LookContext";

const LOOKS: SingleLook[] = ["playful", "swiss", "soft"];
const SUFFIX: Record<SingleLook, string> = { playful: "Playful", swiss: "Swiss", soft: "Soft" };
const entry = (slug: string) => REGISTRY.find((e) => e.slug === slug)!;
const looksOf = (slug: string) => entry(slug).looks!;
const lookDemo = (slug: string, look: SingleLook) => looksOf(slug)[look]!;

describe("a snippet only names components of its own look", () => {
  const cases = REGISTRY.flatMap((e) =>
    e.looks ? LOOKS.map((look) => [e.slug, look, e.looks![look]!.snippet] as const) : [],
  );
  test.each(cases)("%s / %s", (_slug, look, snippet) => {
    for (const other of LOOKS.filter((l) => l !== look)) {
      expect(snippet, `${other} component in a ${look} snippet`).not.toMatch(new RegExp(`[A-Za-z]${SUFFIX[other]}\\b`));
    }
  });
});

describe("modal", () => {
  test.each(LOOKS)("%s snippet imports and uses its own Button", (look) => {
    const { snippet } = lookDemo("modal", look);
    const button = `Button${SUFFIX[look]}`;
    expect(snippet).toContain(`import { Modal${SUFFIX[look]}, ${button} }`);
    expect(snippet).toContain(`<${button}>Open modal</${button}>`);
  });

  test("states what Escape and isDismissable do", () => {
    const a11y = entry("modal").a11y.join(" ");
    expect(a11y).toContain("Escape always closes it");
    expect(a11y).toContain("isDismissable only controls closing on a scrim click");
    expect(a11y).toContain("alertdialog never closes on scrim click");
    expect(a11y).not.toContain("Escape closes it when isDismissable");
  });
});

describe("stack card", () => {
  test.each(LOOKS)("%s demo renders a real, named IconButton action", (look) => {
    const { container } = render(<>{lookDemo("stack-card", look).demo({ text: "Double room", action: true })}</>);
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
    const fake = [...container.querySelectorAll('span[aria-hidden="true"]')].filter((s) => s.textContent === "+" && !s.closest("button"));
    expect(fake).toEqual([]);
  });

  test.each(LOOKS)("%s snippet imports the matching IconButton", (look) => {
    const { snippet } = lookDemo("stack-card", look);
    expect(snippet).toContain(`IconButton${SUFFIX[look]}`);
    expect(snippet).toMatch(new RegExp(`import \\{[^}]*IconButton${SUFFIX[look]}[^}]*\\} from`));
  });
});

describe("stepper", () => {
  const stepper = entry("stepper");
  test("the do-rule says colour encodes state, not shape", () => {
    const dos = stepper.dos.join(" ");
    expect(dos).toContain("Colour encodes step state, not shape");
    expect(dos).not.toMatch(/triangle|square/i);
  });

  test("the demo colours follow step state", () => {
    const { container } = render(<>{stepper.agnostic!.demo({ current: "2" })}</>);
    const dots = [...container.querySelectorAll("li span.rounded-full")];
    expect(dots.map((d) => (["bg-bh-blue", "bg-bh-yellow", "bg-bh-ink"].find((c) => d.classList.contains(c))))).toEqual([
      "bg-bh-blue",
      "bg-bh-blue",
      "bg-bh-yellow",
      "bg-bh-ink",
    ]);
  });
});

test("the demo image is drawn from the library palette", () => {
  const svg = decodeURIComponent(DEMO_IMAGE);
  for (const hex of [HEX.paper, HEX.blue, HEX.red, HEX.yellow]) expect(svg.toLowerCase()).toContain(`fill="${hex.toLowerCase()}"`);
});

describe("batch-2 API is documented", () => {
  const all = JSON.stringify(REGISTRY.map((e) => [e.purpose, e.dos, e.donts, e.a11y, e.looks && LOOKS.map((l) => e.looks![l]!.snippet)]));
  test("no registry text names the removed color prop on look components", () => {
    expect(all).not.toMatch(/ToastOptions\.color|colors=/);
  });
  test("StackCardSwiss accent, AudioPlayerSoft renderTime, Playful chart highlight and the line legend are mentioned", () => {
    expect(lookDemo("stack-card", "swiss").snippet + entry("stack-card").dos.join()).toContain("accent");
    expect(lookDemo("audio-player", "soft").snippet + entry("audio-player").dos.join()).toContain("renderTime");
    expect(entry("line-chart").a11y.join(" ")).toMatch(/legend/i);
    expect(entry("bar-chart").dos.join(" ") + entry("bar-chart").a11y.join(" ")).toMatch(/highlight/);
  });
});
