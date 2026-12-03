import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export type DistFile = { path: string; source: string };

const PRIVATE = /(?:from|import)\s*\(?\s*["'](@bauhaus\/[^"']+)["']/g;

/** An app that installs a public package has no @bauhaus/* packages: private code must be bundled in. */
export function findPrivateImports(files: DistFile[]): string[] {
  return files.flatMap(({ path, source }) => [...source.matchAll(PRIVATE)].map((m) => `${path}: ${m[1]}`));
}

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dirs = process.argv.slice(2);
  if (dirs.length === 0) throw new Error("usage: check-dist-imports.ts <dist dir>...");
  const files = dirs
    .flatMap(walk)
    .filter((f) => /\.(js|mjs|d\.ts)$/.test(f))
    .map((f) => ({ path: f, source: readFileSync(f, "utf8") }));
  const leaks = findPrivateImports(files);
  for (const l of leaks) console.error(`private import in dist: ${l}`);
  if (leaks.length > 0) process.exit(1);
  console.log(`dist imports: OK (${files.length} files)`);
}
