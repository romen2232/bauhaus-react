import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const VERSION_CONST = /export const VERSION = "[^"]*";/;

/** Rewrites the `export const VERSION` literal so it matches the package version. */
export function syncVersionConst(indexSource: string, version: string): string {
  if (!VERSION_CONST.test(indexSource)) throw new Error("src/index.ts has no `export const VERSION`");
  return indexSource.replace(VERSION_CONST, () => `export const VERSION = "${version}";`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(fileURLToPath(import.meta.url), "../../packages");
  for (const dir of ["react", "react-native"]) {
    const { version } = JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8")) as { version: string };
    const indexPath = join(root, dir, "src/index.ts");
    const source = readFileSync(indexPath, "utf8");
    const next = syncVersionConst(source, version);
    if (next !== source) writeFileSync(indexPath, next);
  }
}
