// @vitest-environment node
import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const REPO = resolve(import.meta.dirname, "../..");
const DIST = resolve(REPO, "site/dist");

describe("static build", () => {
  beforeAll(() => {
    execSync("pnpm site:build", { cwd: REPO, stdio: "pipe", env: { ...process.env, NPM_DOWNLOADS: "off" } });
  }, 180_000);

  test("404.html is a copy of index.html (GitHub Pages SPA fallback)", () => {
    expect(readFileSync(resolve(DIST, "404.html"))).toEqual(readFileSync(resolve(DIST, "index.html")));
  });

  test("index.html references assets under the Pages base path", () => {
    const html = readFileSync(resolve(DIST, "index.html"), "utf8");
    const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]!).filter((r) => r.startsWith("/"));
    expect(refs.length).toBeGreaterThan(0);
    for (const ref of refs) expect(ref.startsWith("/bauhaus-react/"), ref).toBe(true);
  });

  test("ships the favicon and the demo audio", () => {
    expect(existsSync(resolve(DIST, "favicon.svg"))).toBe(true);
    expect(existsSync(resolve(DIST, "demo-tune.wav"))).toBe(true);
  });

  test("bundles css and js assets", () => {
    const assets = readdirSync(resolve(DIST, "assets"));
    expect(assets.some((f) => f.endsWith(".css"))).toBe(true);
    expect(assets.some((f) => f.endsWith(".js"))).toBe(true);
  });

  test("index.html carries the page metadata", () => {
    const html = readFileSync(resolve(DIST, "index.html"), "utf8");
    expect(html).toMatch(/<meta\s+name="description"\s+content="[^"]{40,}"/);
    expect(html).toMatch(/<meta\s+name="theme-color"\s+content="#f4efe6"/i);
    expect(html).toMatch(/<meta\s+property="og:title"\s+content="[^"]+"/);
    expect(html).toMatch(/<meta\s+property="og:description"\s+content="[^"]{40,}"/);
  });

  test("the favicon href comes from the Vite base, not a hard-coded path", () => {
    const source = readFileSync(resolve(REPO, "site/index.html"), "utf8");
    expect(source).not.toContain("/bauhaus-react/");
    expect(source).toContain("%BASE_URL%favicon.svg");
    const html = readFileSync(resolve(DIST, "index.html"), "utf8");
    expect(html).toContain('href="/bauhaus-react/favicon.svg"');
  });

  describe("bauhaus-react-native loads on demand", () => {
    const assets = () => readdirSync(resolve(DIST, "assets")).filter((f) => f.endsWith(".js"));
    const entry = () => {
      const html = readFileSync(resolve(DIST, "index.html"), "utf8");
      return /<script[^>]+src="\/bauhaus-react\/assets\/([^"]+\.js)"/.exec(html)![1]!;
    };
    const read = (file: string) => readFileSync(resolve(DIST, "assets", file), "utf8");
    // react-native-web's style sheet groups, and a prop only the native package declares.
    const RNW = "stylesheet-group";
    const NATIVE_PROP = "accessibilityLabel";

    test("the first page carries neither react-native-web nor the native prop tables", () => {
      const code = read(entry());
      expect(code).not.toContain(RNW);
      expect(code).not.toContain(NATIVE_PROP);
    });

    test("both ship as separate chunks", () => {
      const others = assets().filter((f) => f !== entry());
      expect(others.some((f) => read(f).includes(RNW))).toBe(true);
      expect(others.some((f) => read(f).includes(NATIVE_PROP))).toBe(true);
    });
  });
});
