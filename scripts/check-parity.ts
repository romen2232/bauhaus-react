import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { COMPONENTS, NOT_YET_PORTED, WEB_ONLY } from "../packages/core/src/manifest.ts";

export type ParityInput = {
  components: string[];
  webOnly: Record<string, string>;
  notYetPorted: string[];
  webExports: string[];
  nativeExports: string[];
};

/** Human-readable gaps between the component manifest and what each public package exports. */
export function findParityGaps(i: ParityInput): string[] {
  const web = new Set(i.webExports);
  const native = new Set(i.nativeExports);
  const known = new Set(i.components);
  const pending = new Set(i.notYetPorted);
  const gaps: string[] = [];
  for (const name of i.webExports) if (!known.has(name)) gaps.push(`${name}: exported by bauhaus-react but missing from COMPONENTS`);
  for (const name of i.components) {
    if (!web.has(name)) gaps.push(`${name}: missing from bauhaus-react`);
    if (name in i.webOnly) {
      if (native.has(name)) gaps.push(`${name}: listed as web-only but exported by bauhaus-react-native`);
      continue;
    }
    if (pending.has(name)) {
      if (web.has(name) && native.has(name))
        gaps.push(`${name}: listed as not yet ported but exported by both; remove it from NOT_YET_PORTED`);
      continue;
    }
    if (!native.has(name)) gaps.push(`${name}: missing from bauhaus-react-native`);
  }
  return gaps;
}

/** Component names re-exported by a package index through `export * from "./components/<look>/<Name>/index.js"`. */
export function componentExports(indexSource: string): string[] {
  return [...indexSource.matchAll(/from\s+"\.\/components\/(?!_base)[^/"]+\/([A-Za-z]+)\/index(?:\.js)?"/g)].map(
    (m) => m[1] as string,
  );
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  const root = join(import.meta.dirname, "..");
  const read = (pkg: string) => {
    try {
      return componentExports(readFileSync(join(root, "packages", pkg, "src/index.ts"), "utf8"));
    } catch {
      return [];
    }
  };
  const gaps = findParityGaps({
    components: [...COMPONENTS],
    webOnly: { ...WEB_ONLY },
    notYetPorted: [...NOT_YET_PORTED],
    webExports: read("react"),
    nativeExports: read("react-native"),
  });
  for (const g of gaps) console.error(g);
  if (gaps.length > 0) process.exit(1);
  console.log("parity: OK");
}
