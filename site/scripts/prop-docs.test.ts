// Completeness gate for the public prop documentation of both packages.
import { resolve } from "node:path";
import { componentNames, extractProps, undocumentedDefaults, type PropDoc } from "./extract-props.ts";

const REPO = resolve(import.meta.dirname, "../..");
const ENTRIES = {
  web: resolve(REPO, "packages/react/src/index.ts"),
  native: resolve(REPO, "packages/react-native/src/index.ts"),
};

type Own = Extract<PropDoc, { inherited: false }>;

describe.each(Object.entries(ENTRIES))("%s prop documentation", (_platform, entry) => {
  const names = componentNames(entry);
  const docs = extractProps(entry, names);
  const own = Object.entries(docs).flatMap(([component, props]) =>
    props.filter((p): p is Own => !p.inherited).map((prop) => ({ component, prop })),
  );

  test("covers every exported component", () => {
    expect(names.length).toBeGreaterThan(100);
    expect(Object.keys(docs)).toHaveLength(names.length);
  });

  // Without these floors the checks below would pass on an extraction that found nothing.
  test("extracts the props and item shapes it is meant to check", () => {
    const shapes = own.flatMap(({ prop }) => prop.shapes ?? []);
    expect(own.length).toBeGreaterThan(800);
    expect(shapes.length).toBeGreaterThan(50);
    expect(shapes.flatMap((s) => s.fields).length).toBeGreaterThan(100);
  });

  test("describes every prop", () => {
    expect(own.filter(({ prop }) => !prop.description).map(({ component, prop }) => `${component}.${prop.name}`)).toEqual([]);
  });

  test("describes every field of every item shape", () => {
    const missing = own.flatMap(({ component, prop }) =>
      (prop.shapes ?? []).flatMap((shape) =>
        shape.fields.filter((f) => !f.description).map((f) => `${component}.${prop.name}: ${shape.name}.${f.name}`),
      ),
    );
    expect(missing).toEqual([]);
  });

  test("shows a default for every optional prop that has one in code", () => {
    expect(undocumentedDefaults(entry, docs)).toEqual([]);
  });
}, 120_000);
