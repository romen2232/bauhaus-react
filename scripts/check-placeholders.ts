import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export type SourceFile = { path: string; source: string };

// Invented names from the design references; the site and packages only talk about this library.
const PLACEHOLDER = /\b(?:modulo|offmenu|mijonju)\b|\best\.\s*2019\b/gi;

const SKIPPED_DIRS = new Set(["node_modules", "dist", "storybook-static", "generated"]);
const SOURCE_FILE = /\.(?:[cm]?[jt]sx?|json|css|html|mdx?|svg)$/;

export function findPlaceholders(files: SourceFile[]): string[] {
  return files.flatMap(({ path, source }) =>
    source
      .split("\n")
      .flatMap((line, index) => [...line.matchAll(PLACEHOLDER)].map(([match]) => `${path}:${index + 1}: placeholder content "${match}"`)),
  );
}

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIPPED_DIRS.has(entry.name)) return [];
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(import.meta.dirname, "..");
  const files = ["site", "packages"]
    .flatMap((d) => walk(join(root, d)))
    .filter((f) => SOURCE_FILE.test(f))
    .map((f) => ({ path: relative(root, f), source: readFileSync(f, "utf8") }));
  const problems = findPlaceholders(files);
  for (const p of problems) console.error(p);
  if (problems.length > 0) process.exit(1);
  console.log(`placeholders: OK (${files.length} files)`);
}
