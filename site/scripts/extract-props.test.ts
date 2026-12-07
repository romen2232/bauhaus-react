import { resolve } from "node:path";
import { componentNames, extractProps, type PropDoc } from "./extract-props.ts";

const ENTRY = resolve(import.meta.dirname, "../../packages/react/src/index.ts");

type Own = Extract<PropDoc, { inherited: false }>;
const own = (docs: PropDoc[]): Own[] => docs.filter((d): d is Own => !d.inherited);

describe("extractProps", () => {
  test("extracts own props", () => {
    const docs = own(extractProps(ENTRY, ["ButtonPlayful"]).ButtonPlayful!);
    expect(docs.find((d) => d.name === "href")).toMatchObject({ required: false });
    expect(docs.find((d) => d.name === "tone")!.type).toContain('"red"');
  }, 60_000);

  test("collapses inherited DOM props into one entry", () => {
    const all = extractProps(ENTRY, ["ButtonPlayful"]).ButtonPlayful!;
    const inherited = all.filter((d) => d.inherited);
    expect(inherited).toHaveLength(1);
    expect(inherited[0]).toMatchObject({ inherited: true, from: "dom" });
    expect((inherited[0] as { count: number }).count).toBeGreaterThan(0);
    const names = own(all).map((d) => d.name);
    expect(names).not.toContain("onClick");
    expect(names).not.toContain("aria-label");
  }, 60_000);

  test("reads defaults from destructuring", () => {
    const docs = own(extractProps(ENTRY, ["Shape"]).Shape!);
    expect(docs.find((d) => d.name === "rotate")!.defaultValue).toBe("0");
    expect(docs.find((d) => d.name === "color")!.defaultValue).toBe('"red"');
  }, 60_000);

  test("keeps ReactNode readable", () => {
    const docs = own(extractProps(ENTRY, ["ButtonSoft"]).ButtonSoft!);
    expect(docs.find((d) => d.name === "children")!.type).toBe("ReactNode");
  }, 60_000);

  test("reads descriptions from JSDoc", () => {
    const docs = own(extractProps(ENTRY, ["ButtonPlayful"]).ButtonPlayful!);
    expect(docs.find((d) => d.name === "tone")!.description).toContain("Fill colour");
  }, 60_000);
});

describe("item shapes", () => {
  const shapesOf = (component: string, prop: string) =>
    own(extractProps(ENTRY, [component])[component]!).find((d) => d.name === prop)!.shapes!;

  test("spells out the fields of an array item type", () => {
    const [shape] = shapesOf("TabsPlayful", "items");
    expect(shape!.name).toBe("TabItem");
    expect(shape!.fields.map((f) => [f.name, f.required])).toEqual([
      ["id", true],
      ["title", true],
      ["content", true],
      ["disabled", false],
    ]);
    expect(shape!.fields.find((f) => f.name === "title")!.type).toBe("ReactNode");
    expect(shape!.fields.find((f) => f.name === "disabled")!.defaultValue).toBe("false");
  }, 60_000);

  test("includes the shapes nested inside a shape", () => {
    expect(shapesOf("LineChartSoft", "series").map((s) => s.name)).toEqual(["ChartSeries", "ChartDatum"]);
  }, 60_000);

  test("names an anonymous object after its prop", () => {
    const [shape] = shapesOf("ProjectCardSoft", "tag");
    expect(shape!.name).toBe("tag");
    expect(shape!.fields.map((f) => f.name)).toEqual(["label", "tone"]);
  }, 60_000);
});

describe("defaults", () => {
  const defaultOf = (component: string, prop: string) =>
    own(extractProps(ENTRY, [component])[component]!).find((d) => d.name === prop)!.defaultValue;

  test("follows the props spread into the base component", () => {
    expect(defaultOf("BarChartSwiss", "height")).toBe("240");
    expect(defaultOf("SparklineSwiss", "height")).toBe("32");
    expect(defaultOf("ModalSoft", "size")).toBe('"md"');
  }, 60_000);

  test("resolves shared constants to their value", () => {
    expect(defaultOf("ButtonPlayful", "tone")).toBe('"yellow"');
    expect(defaultOf("TagSoft", "tone")).toBe('"neutral"');
    expect(defaultOf("SelectSwiss", "placeholder")).toBe('"Select an option"');
  }, 60_000);

  test("takes @default when the fallback lives outside the component", () => {
    expect(defaultOf("DateStripSoft", "days")).toBe("7");
  }, 60_000);

  test("reports no default for a fallback that is a code expression", () => {
    const native = resolve(import.meta.dirname, "../../packages/react-native/src/index.ts");
    const docs = own(extractProps(native, ["IconButtonSoft"]).IconButtonSoft!);
    expect(docs.find((d) => d.name === "accessibilityLabel")!.defaultValue).toBeNull();
  }, 60_000);

  test("omits the removed props that only exist to reject old names", () => {
    const names = own(extractProps(ENTRY, ["ButtonPlayful"]).ButtonPlayful!).map((d) => d.name);
    expect(names).not.toContain("color");
  }, 60_000);
});

describe("componentNames", () => {
  test("lists PascalCase function exports only", () => {
    const names = componentNames(ENTRY);
    expect(names).toContain("ButtonSoft");
    expect(names).toContain("Shape");
    expect(names).toContain("ToastRegionSwiss");
    expect(names).not.toContain("cn");
    expect(names).not.toContain("VERSION");
    expect(names).not.toContain("toast");
  }, 60_000);
});
