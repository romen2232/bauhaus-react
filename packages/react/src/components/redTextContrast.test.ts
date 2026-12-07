import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

// Red (and the Swiss accent, which is red) reaches only 3.39:1 on paper: enough for large text
// (WCAG 1.4.3: 24px and up, or 18.66px bold), not for body copy. Any class string that sets red
// text must also set a size of text-2xl or larger. BigNumber is excluded: its 7xl numerals are
// verified in its own tests.
const RED_TEXT = /(^|[\s:])text-bh-(red|accent)(?![\w-])/;
const LARGE_SIZE = /(^|[\s:])text-(2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)(?![\w-])/;
const LARGE_ARBITRARY = /(^|[\s:])text-\[(\d+(?:\.\d+)?)px\]/;
const LITERAL = /"([^"\n]*)"|'([^'\n]*)'|`([^`]*)`/g;
const EXCLUDED = new Set(["primitives/BigNumber/BigNumber.tsx"]);

const hasLargeSize = (literal: string) => {
  if (LARGE_SIZE.test(literal)) return true;
  const px = LARGE_ARBITRARY.exec(literal);
  return px !== null && Number(px[2]) >= 24;
};

/** Class-name string literals in `source` that set red text without a large size. */
export function redTextViolations(source: string): string[] {
  const found: string[] = [];
  for (const m of source.matchAll(LITERAL)) {
    const literal = m[1] ?? m[2] ?? m[3] ?? "";
    if (RED_TEXT.test(literal) && !hasLargeSize(literal)) found.push(literal);
  }
  return found;
}

describe("redTextViolations", () => {
  it("flags red or accent text without a large size", () => {
    expect(redTextViolations(`const a = "text-bh-red"`)).toEqual(["text-bh-red"]);
    expect(redTextViolations(`cn("font-bold text-bh-accent text-lg")`)).toEqual(["font-bold text-bh-accent text-lg"]);
    expect(redTextViolations("const a = `hover:text-bh-red text-xl`")).toHaveLength(1);
  });

  it("accepts red text at text-2xl and up, including arbitrary 24px+", () => {
    expect(redTextViolations(`"text-bh-red text-2xl"`)).toEqual([]);
    expect(redTextViolations(`"md:text-7xl text-bh-accent"`)).toEqual([]);
    expect(redTextViolations(`"text-bh-red text-[32px]"`)).toEqual([]);
    expect(redTextViolations(`"text-bh-red text-[16px]"`)).toHaveLength(1);
  });

  it("ignores other colours and non-text red utilities", () => {
    expect(redTextViolations(`"bg-bh-red text-bh-ink text-sm"`)).toEqual([]);
    expect(redTextViolations(`"fill-bh-red stroke-bh-accent"`)).toEqual([]);
    expect(redTextViolations(`"text-bh-red-dark"`)).toEqual([]);
  });
});

const sources = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.tsx?$/.test(name) && !/\.(test|stories)\.tsx?$/.test(name) ? [path] : [];
  });

it("no component sets red or accent text below text-2xl", () => {
  const root = join(import.meta.dirname);
  const offending = sources(root)
    .filter((file) => !EXCLUDED.has(relative(root, file)))
    .flatMap((file) => redTextViolations(readFileSync(file, "utf8")).map((v) => `${relative(root, file)}: ${v}`));
  expect(offending).toEqual([]);
});
