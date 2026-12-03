import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export type SourceFile = { path: string; source: string };
export type BoundaryViolation = { path: string; specifier: string };

const FORBIDDEN = /^(react-dom|react-native|react-aria|react-aria-components|@react-aria\/)/;
const SPECIFIERS = [
  /\b(?:import|export)\b[^"'`;]*?\bfrom\s*["']([^"']+)["']/g,
  /\bimport\s*["']([^"']+)["']/g,
  /\b(?:require|import)\s*\(\s*["']([^"']+)["']\s*\)/g,
];
const DOM_GLOBAL = /(?<![\w$.])(window|document)\./g;

const stripComments = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");

/** Shared packages must not reach for a renderer, an accessibility library or the DOM. */
export function findBoundaryViolations(files: SourceFile[]): BoundaryViolation[] {
  const found: BoundaryViolation[] = [];
  for (const { path, source } of files) {
    const code = stripComments(source);
    for (const re of SPECIFIERS)
      for (const m of code.matchAll(re)) if (FORBIDDEN.test(m[1] ?? "")) found.push({ path, specifier: m[1] as string });
    for (const m of code.matchAll(DOM_GLOBAL)) found.push({ path, specifier: `${m[1]}.` });
  }
  return found;
}

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (name === "node_modules" || name === "__fixtures__") return [];
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  const root = join(import.meta.dirname, "..");
  const files = ["packages/tokens/src", "packages/core/src"]
    .flatMap((d) => walk(join(root, d)))
    .filter((f) => /\.(ts|tsx)$/.test(f) && !/\.test\.(ts|tsx)$/.test(f))
    .map((f) => ({ path: relative(root, f), source: readFileSync(f, "utf8") }));
  const violations = findBoundaryViolations(files);
  for (const v of violations) console.error(`${v.path}: forbidden "${v.specifier}" in a shared package`);
  if (violations.length > 0) process.exit(1);
  console.log(`boundaries: OK (${files.length} files)`);
}
