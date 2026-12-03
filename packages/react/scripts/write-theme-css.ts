import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { buildThemeCss } from "@bauhaus/tokens";

// theme.css is generated from @bauhaus/tokens. It is committed at src/theme.css so the site and
// consumers can import it as-is; extra output paths (relative to the package) may be passed as arguments.
const root = resolve(import.meta.dirname, "..");
const css = buildThemeCss();
for (const out of ["src/theme.css", ...process.argv.slice(2)]) {
  const target = resolve(root, out);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, css);
}
