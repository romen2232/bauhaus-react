import { loadProps, propsFor } from "../PropsTable";
import { REGISTRY } from "./index";
import { snippetFor } from "./helpers";

/** React Native core components a native snippet may use alongside the library. */
const CORE = new Set(["View", "Text", "Image", "ScrollView", "Pressable"]);

beforeAll(() => loadProps("native"));

type Tag = { name: string; attributes: string[] };

/** The JSX opening tags of a snippet, with the attribute names written at the top level of each. */
export function jsxTags(code: string): Tag[] {
  const tags: Tag[] = [];
  for (const m of code.matchAll(/<([A-Za-z][\w.]*)/g)) {
    const attributes: string[] = [];
    let depth = 0;
    let quote: string | null = null;
    let i = m.index + m[0].length;
    for (; i < code.length; i++) {
      const c = code[i]!;
      if (quote) {
        if (c === quote) quote = null;
      } else if (c === '"' || c === "'" || c === "`") quote = c;
      else if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (depth === 0 && c === ">") break;
      else if (depth === 0 && /\s/.test(c)) {
        const attr = /^([A-Za-z][\w-]*)(?=[=\s/>])/.exec(code.slice(i + 1));
        if (attr) attributes.push(attr[1]!);
      }
    }
    tags.push({ name: m[1]!, attributes });
  }
  return tags;
}

const imported = (code: string) =>
  new Set([...code.matchAll(/import \{([^}]*)\} from "([^"]+)"/g)].flatMap((m) => m[1]!.split(",").map((s) => s.trim())));

const cases = REGISTRY.flatMap((entry) =>
  entry.agnostic
    ? [[entry.slug, "agnostic", snippetFor(entry.agnostic, "native")] as const]
    : Object.entries(entry.looks ?? {}).map(([look, demo]) => [entry.slug, look, snippetFor(demo, "native")] as const),
);

test("reads the JSX it checks", () => {
  expect(jsxTags('<A b="x>" c={{ d: <E f /> }} g>\n<h1 i>')).toEqual([
    { name: "A", attributes: ["b", "c", "g"] },
    { name: "E", attributes: ["f"] },
    { name: "h1", attributes: ["i"] },
  ]);
});

describe.each(cases)("native snippet %s / %s", (_slug, _look, snippet) => {
  test("imports from bauhaus-react-native only", () => {
    expect(snippet).toContain('from "bauhaus-react-native"');
    expect(snippet).not.toContain('from "bauhaus-react"');
  });

  test("uses no DOM elements, classes or DOM events", () => {
    const dom = jsxTags(snippet).filter((t) => /^[a-z]/.test(t.name));
    expect(dom.map((t) => t.name)).toEqual([]);
    expect(snippet).not.toMatch(/className|onClick|preventDefault/);
  });

  test("imports every component it renders", () => {
    const names = imported(snippet);
    const missing = jsxTags(snippet).filter((t) => /^[A-Z]/.test(t.name) && !names.has(t.name.split(".")[0]!));
    expect(missing.map((t) => t.name)).toEqual([]);
  });

  test("passes the library's components only props that bauhaus-react-native declares", () => {
    const unknown = jsxTags(snippet)
      .filter((t) => /^[A-Z]/.test(t.name) && !CORE.has(t.name) && !t.name.includes("."))
      .flatMap((t) => {
        const own = new Set(propsFor(t.name, "native").flatMap((d) => (d.inherited ? [] : [d.name])));
        expect(own.size, `${t.name} is not a bauhaus-react-native component`).toBeGreaterThan(0);
        return t.attributes.filter((a) => a !== "key" && !own.has(a)).map((a) => `${t.name}.${a}`);
      });
    expect(unknown).toEqual([]);
  });
});
