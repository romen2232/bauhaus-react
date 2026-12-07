import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export type PackManifest = {
  name: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

/** `pnpm pack --json` omits dependency fields, so read them from the package directory's package.json. */
export function loadManifest(dir: string): PackManifest {
  return JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as PackManifest;
}

const REQUIRED = ["README.md", "LICENSE", "CHANGELOG.md"];
const ROOT_FILES = new Set(["package.json", ...REQUIRED]);

function isAllowed(file: string): boolean {
  if (ROOT_FILES.has(file)) return true;
  if (!file.startsWith("dist/")) return false;
  return !/\.(test|stories)\./.test(file) && !file.includes("__fixtures__/");
}

/** Human-readable problems in the list of files `npm pack` would publish for a package. */
export function findPackProblems(files: string[], manifest: PackManifest): string[] {
  const { name } = manifest;
  const problems: string[] = [];
  for (const file of files) if (!isAllowed(file)) problems.push(`${name}: unexpected file in tarball: ${file}`);
  for (const field of ["dependencies", "peerDependencies"] as const)
    for (const dep of Object.keys(manifest[field] ?? {}))
      if (dep.startsWith("@bauhaus/")) problems.push(`${name}: private package in ${field}: ${dep}`);
  for (const required of REQUIRED) if (!files.includes(required)) problems.push(`${name}: missing ${required}`);
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dirs = process.argv.slice(2);
  if (dirs.length === 0) {
    console.error("usage: check-pack.ts <package dir>...");
    process.exit(1);
  }
  const problems: string[] = [];
  for (const dir of dirs) {
    const cwd = resolve(dir);
    const dest = mkdtempSync(join(tmpdir(), "check-pack-"));
    try {
      const out = execFileSync("pnpm", ["pack", "--json", "--pack-destination", dest], { cwd, encoding: "utf8" });
      const packed = JSON.parse(out.slice(out.indexOf("{")));
      const files = (packed.files as { path: string }[]).map((f) => f.path);
      problems.push(...findPackProblems(files, loadManifest(cwd)));
    } finally {
      rmSync(dest, { recursive: true, force: true });
    }
  }
  for (const p of problems) console.error(p);
  if (problems.length > 0) process.exit(1);
  console.log("pack: OK");
}
