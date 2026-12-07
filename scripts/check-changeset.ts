import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SHIPPED_SOURCE = /^packages\/(react|react-native|core|tokens)\/src\//;
const NON_SHIPPED = /\.(test|stories)\.(ts|tsx)$/;
const CHANGESET_FILE = /^\.changeset\/(?!README\.md$)[^/]+\.md$/;

/** True when the diff touches source that ends up in a published package (including the bundled private packages). */
export function needsChangeset(changedFiles: string[]): boolean {
  return changedFiles.some((file) => SHIPPED_SOURCE.test(file) && !NON_SHIPPED.test(file));
}

export function hasChangeset(changedFiles: string[]): boolean {
  return changedFiles.some((file) => CHANGESET_FILE.test(file));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const changed = execFileSync("git", ["diff", "--name-only", "origin/main...HEAD"], { encoding: "utf8" }).split("\n").filter(Boolean);
  if (needsChangeset(changed) && !hasChangeset(changed)) {
    console.error("This change touches published package source but adds no changeset. Run `pnpm changeset`.");
    process.exit(1);
  }
  console.log("changeset: OK");
}
