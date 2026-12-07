// Simulates a consumer app: builds the package, then compiles CSS that only scans dist/.
// Fails if a class used by the components is invisible to the consumer's Tailwind.
import { execSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const run = (cmd) => execSync(cmd, { cwd: root, stdio: "inherit" });

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// An app that installs this package has no @bauhaus/* packages: private code must be bundled in.
function assertNoPrivateImports() {
  const leaks = walk(join(root, "dist"))
    .filter((f) => /\.(js|d\.ts)$/.test(f))
    .filter((f) => /(?:from|import)\s*\(?\s*["']@bauhaus\//.test(readFileSync(f, "utf8")));
  for (const f of leaks) console.log(`PRIVATE IMPORT @bauhaus/* in ${f}`);
  if (leaks.length > 0) process.exit(1);
}

run("pnpm build");
assertNoPrivateImports();
run("pnpm exec tailwindcss -i consumer-smoke/input.css -o consumer-smoke/out.css");
// Types must resolve for consumers on strict Node ESM resolution, not only bundlers.
run("pnpm exec tsc -p consumer-smoke/types/tsconfig.json");
// Consumers still on TypeScript 5 must compile the declarations emitted by TS 7 too.
run("node node_modules/typescript5/bin/tsc -p consumer-smoke/types/tsconfig.json");

const css = readFileSync(join(root, "consumer-smoke/out.css"), "utf8");
const expected = [
  ".bg-bh-pink",
  ".bg-bh-navy",
  ".text-bh-paper",
  ".grid-cols-5",
  ".rounded-tl-full",
  ".shadow-bh-hard",
  ".motion-safe\\:animate-bh-spin",
  "@keyframes bh-spin",
  ".md\\:grid-cols-3",
  ".focus-visible\\:outline-bh-ink",
  // Every token is a CSS variable, even if no utility uses it (README promise).
  "--color-bh-sand:",
  "--color-bh-accent:",
  "--radius-bh-soft:",
  "--font-bh-grotesk:",
  "@keyframes bh-slide",
  "@keyframes bh-wordmark",
  "animation-timeline: scroll()",
  "conic-gradient(currentColor 25%",
  ".text-bh-blue",
  ".motion-safe\\:animate-bh-slide",
  "@keyframes bh-grow",
  ".bg-bh-paper-white",
  ".text-bh-muted-text",
  ".font-bh-grotesk",
  ".bg-bh-accent",
  // Forms (0.5a): one literal per look plus the Select popover width.
  ".data-\\[checked\\]\\:bg-bh-ink",
  ".data-\\[checked\\]\\:bg-bh-charcoal",
  ".data-\\[invalid\\]\\:border-bh-accent",
  ".min-w-\\(--trigger-width\\)",
  // Charts (0.7): SVG fill/stroke utilities and the visually hidden data table.
  ".fill-bh-red",
  ".fill-bh-accent",
  ".stroke-bh-ink",
  ".stroke-bh-rule",
  ".sr-only",
  ".fill-bh-charcoal\\/80",
];

let failed = false;
for (const needle of expected) {
  const found = css.includes(needle);
  console.log(`${found ? "found  " : "MISSING"} ${needle}`);
  if (!found) failed = true;
}

for (const file of walk(join(root, "dist")).filter((f) => f.endsWith(".js"))) {
  if (readFileSync(file, "utf8").includes("bh-${")) {
    console.log(`INTERPOLATED class in ${file}`);
    failed = true;
  }
}

// Client components must keep their "use client" directive after the build (RSC consumers rely on it).
const isClient = (code) => /^\s*(["'])use client\1;?/.test(code);
const sources = walk(join(root, "src")).filter((f) => f.endsWith(".tsx") && !/\.(test|stories)\.tsx$/.test(f));
for (const src of sources) {
  if (!isClient(readFileSync(src, "utf8"))) continue;
  const built = src.replace(join(root, "src"), join(root, "dist")).replace(/\.tsx$/, ".js");
  let code = "";
  try {
    code = readFileSync(built, "utf8");
  } catch {
    console.log(`MISSING BUILD OUTPUT ${built}`);
    failed = true;
    continue;
  }
  if (isClient(code)) {
    console.log(`directive kept ${built}`);
  } else {
    console.log(`MISSING DIRECTIVE ${built}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("consumer smoke: OK");
