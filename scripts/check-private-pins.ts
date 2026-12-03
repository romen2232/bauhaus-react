import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export type PinPackage = { name: string; dependencies: Record<string, string>; files: { path: string; source: string }[] };

// `<pkg>/private/...` (scoped or not), as a static import, re-export, dynamic import or type import.
const PRIVATE = /(?:from|import)\s*\(?\s*["']((?:@[^/"']+\/)?[^/"'@][^/"']*)\/private\/[^"']*["']/g;
const EXACT = /^\d+\.\d+\.\d+(?:-[\w.]+)?$/;

/**
 * `/private/` paths are not public API: they may move in any minor release. Any package that imports one must
 * declare that dependency with an exact version, so a caret range cannot pull in a layout the code does not match.
 */
export function findUnpinnedPrivateImports(packages: PinPackage[]): string[] {
  return packages.flatMap(({ name, dependencies, files }) => {
    const seen = new Set<string>();
    return files.flatMap(({ path, source }) =>
      [...source.matchAll(PRIVATE)].flatMap((m) => {
        const dep = m[1];
        const range = dependencies[dep];
        if (seen.has(dep) || (range !== undefined && EXACT.test(range))) return [];
        seen.add(dep);
        return [`${name}: ${dep} is imported from a /private/ path (${path}) but declared as ${range ?? "nothing"}; pin an exact version`];
      }),
    );
  });
}

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    if (name === "node_modules" || name === "dist") return [];
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(fileURLToPath(import.meta.url), "../../packages");
  const packages = readdirSync(root).filter((d) => d !== "node_modules").map((dir) => {
    const manifest = JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"));
    const files = walk(join(root, dir, "src"))
      .filter((f) => /\.(ts|tsx)$/.test(f))
      .map((f) => ({ path: f.slice(join(root, dir).length + 1), source: readFileSync(f, "utf8") }));
    return { name: manifest.name as string, dependencies: (manifest.dependencies ?? {}) as Record<string, string>, files };
  });
  const problems = findUnpinnedPrivateImports(packages);
  for (const p of problems) console.error(p);
  if (problems.length > 0) process.exit(1);
  console.log("private pins: OK");
}
