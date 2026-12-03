import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export type VersionPackage = { name: string; version: string; versionConst: string | undefined };

/** The first package is the reference: every other package must share its version, and each VERSION const its own package.json. */
export function findVersionDrift(packages: VersionPackage[]): string[] {
  const [reference] = packages;
  return packages.flatMap(({ name, version, versionConst }) => {
    const problems: string[] = [];
    if (reference && version !== reference.version) {
      problems.push(`${name}: version ${version} differs from ${reference.name} ${reference.version}; public packages version in lockstep`);
    }
    if (versionConst === undefined) problems.push(`${name}: src/index.ts has no \`export const VERSION\``);
    else if (versionConst !== version) problems.push(`${name}: src/index.ts exports VERSION "${versionConst}" but package.json says ${version}`);
    return problems;
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(fileURLToPath(import.meta.url), "../../packages");
  const packages = ["react", "react-native"].map((dir) => {
    const manifest = JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"));
    const index = readFileSync(join(root, dir, "src/index.ts"), "utf8");
    return { name: manifest.name as string, version: manifest.version as string, versionConst: index.match(/export const VERSION = "([^"]+)"/)?.[1] };
  });
  const problems = findVersionDrift(packages);
  for (const p of problems) console.error(p);
  if (problems.length > 0) process.exit(1);
  console.log("versions: OK");
}
