// Build-time props extraction. Uses the TypeScript 5 compiler API (`typescript5`): the
// repo's TypeScript 7 ships no JS compiler API. Run with `node --experimental-strip-types`.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript5";

export type FieldDoc = { name: string; type: string; required: boolean; defaultValue: string | null; description: string };
/** The fields of an object type a prop accepts, e.g. the item type of an array prop. */
export type ShapeDoc = { name: string; fields: FieldDoc[] };

export type PropDoc =
  | (FieldDoc & { inherited: false; shapes?: ShapeDoc[] })
  | { inherited: true; from: "dom"; count: number };

const REPO = resolve(import.meta.dirname, "../..");
/** Props declared in the libraries or in the private packages they bundle are the libraries' own. */
const OWN_ROOTS = ["react", "react-native", "core", "tokens"].map((p) => `${resolve(REPO, "packages", p, "src")}/`);

const programs = new Map<string, ts.Program>();

function programFor(entry: string): ts.Program {
  let program = programs.get(entry);
  if (!program) {
    program = ts.createProgram([entry], {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.ReactJSX,
      strict: true,
      skipLibCheck: true,
      noEmit: true,
      types: [],
    });
    programs.set(entry, program);
  }
  return program;
}

function moduleExports(entry: string) {
  const program = programFor(entry);
  const checker = program.getTypeChecker();
  const mod = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!;
  const resolveAlias = (s: ts.Symbol) => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s);
  return { checker, symbols: checker.getExportsOfModule(mod).map((s) => ({ name: s.getName(), symbol: resolveAlias(s) })) };
}

/** PascalCase function exports of the entry: the library's components. */
export function componentNames(entry: string): string[] {
  return moduleExports(entry)
    .symbols.filter(({ name, symbol }) => /^[A-Z]/.test(name) && symbol.flags & ts.SymbolFlags.Function)
    .map(({ name }) => name)
    .sort();
}

const isOwnFile = (node: ts.Node) => OWN_ROOTS.some((root) => node.getSourceFile().fileName.startsWith(root));
const isOwn = (s: ts.Symbol) => (s.declarations ?? []).some(isOwnFile);

/**
 * A default worth printing: a literal as written, or the literal behind a shared constant such as
 * `TAG_DEFAULTS.soft.tone`. Code expressions are not; those props state theirs with `@default`.
 */
function readDefault(checker: ts.TypeChecker, expr: ts.Expression): string | undefined {
  const type = checker.getTypeAtLocation(expr);
  if (type.isStringLiteral()) return JSON.stringify(type.value);
  if (type.isNumberLiteral()) return String(type.value);
  if (type.flags & ts.TypeFlags.BooleanLiteral) return checker.typeToString(type);
  return ts.isArrayLiteralExpression(expr) && expr.elements.length === 0 ? "[]" : undefined;
}

/** The function behind a JSX tag, when it is one of the libraries' own components. */
function ownComponent(checker: ts.TypeChecker, tag: ts.JsxTagNameExpression): ts.FunctionDeclaration | undefined {
  let symbol = checker.getSymbolAtLocation(tag);
  if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
  const decl = symbol?.valueDeclaration;
  return decl && ts.isFunctionDeclaration(decl) && isOwnFile(decl) ? decl : undefined;
}

const propKey = (el: ts.BindingElement) => {
  const key = el.propertyName ?? el.name;
  return ts.isIdentifier(key) || ts.isStringLiteral(key) ? key.text : undefined;
};

/**
 * The defaults a component applies: destructuring initializers, `prop ?? value` fallbacks, and the
 * same again in every library component it spreads its props into (the `_base` behind a skin).
 */
function defaultsOf(checker: ts.TypeChecker, decl: ts.Declaration | undefined, seen = new Set<ts.Node>()): Map<string, string> {
  const defaults = new Map<string, string>();
  if (!decl || !ts.isFunctionDeclaration(decl) || seen.has(decl)) return defaults;
  seen.add(decl);

  const param = decl.parameters[0];
  if (!param) return defaults;
  const propsName = ts.isIdentifier(param.name) ? param.name.text : undefined;
  const locals = new Set<string>();
  const nested: ts.FunctionDeclaration[] = [];
  const add = (key: string, expr: ts.Expression) => {
    // A blank filler is a rendering fallback, not a default a caller can rely on.
    if (ts.isStringLiteral(expr) && expr.text !== "" && expr.text.trim() === "") return;
    const value = readDefault(checker, expr);
    if (value !== undefined && !defaults.has(key)) defaults.set(key, value);
  };
  const bind = (pattern: ts.ObjectBindingPattern) => {
    for (const el of pattern.elements) {
      const key = propKey(el);
      if (key === undefined || el.dotDotDotToken) continue;
      if (ts.isIdentifier(el.name)) locals.add(el.name.text);
      if (el.initializer) add(key, el.initializer);
    }
  };

  if (ts.isObjectBindingPattern(param.name)) bind(param.name);
  const visit = (node: ts.Node) => {
    if (ts.isVariableDeclaration(node) && ts.isObjectBindingPattern(node.name) && node.initializer?.getText() === propsName) {
      bind(node.name);
    }
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken) {
      const left = node.left;
      if (ts.isIdentifier(left) && locals.has(left.text)) add(left.text, node.right);
      if (ts.isPropertyAccessExpression(left) && left.expression.getText() === propsName) add(left.name.text, node.right);
    }
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.attributes.properties.some(ts.isJsxSpreadAttribute)) {
      const child = ownComponent(checker, node.tagName);
      if (child) nested.push(child);
    }
    ts.forEachChild(node, visit);
  };
  if (decl.body) visit(decl.body);

  for (const child of nested) {
    for (const [key, value] of defaultsOf(checker, child, seen)) if (!defaults.has(key)) defaults.set(key, value);
  }
  return defaults;
}

/** `InTypeAlias` expands ReactNode into its full union; show the alias instead. */
const readable = (type: string) => (type.includes("ReactPortal") && type.includes("Iterable<ReactNode>") ? "ReactNode" : type);

const FORMAT = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias;

const describeSymbols = (checker: ts.TypeChecker, symbols: ts.Symbol[]) =>
  symbols.map((s) => ts.displayPartsToString(s.getDocumentationComment(checker))).find(Boolean) ?? "";

/** The `@default` tag, for fallbacks that live where the extractor cannot read them (hooks, layouts). */
const defaultTag = (checker: ts.TypeChecker, symbols: ts.Symbol[]) => {
  const tag = symbols.flatMap((s) => s.getJsDocTags(checker)).find((t) => t.name === "default");
  return tag ? ts.displayPartsToString(tag.text).trim() : null;
};

/** Merges the properties of a union of object types into one row per name. */
function mergeProperties(checker: ts.TypeChecker, members: readonly ts.Type[], at: ts.Node) {
  const merged = new Map<string, { symbols: ts.Symbol[]; required: boolean; types: Set<string>; values: ts.Type[] }>();
  for (const member of members) {
    for (const prop of checker.getPropertiesOfType(member)) {
      const row = merged.get(prop.getName()) ?? { symbols: [], required: true, types: new Set<string>(), values: [] };
      const optional = (prop.flags & ts.SymbolFlags.Optional) !== 0;
      const declared = checker.getTypeOfSymbolAtLocation(prop, prop.valueDeclaration ?? at);
      const type = optional ? checker.getNonNullableType(declared) : declared;
      row.symbols.push(prop);
      row.required &&= !optional;
      if (!(type.flags & ts.TypeFlags.Never) && !(optional && type.flags & ts.TypeFlags.Undefined)) {
        row.types.add(readable(checker.typeToString(type, undefined, FORMAT)));
        row.values.push(type);
      }
      merged.set(prop.getName(), row);
    }
  }
  // A prop missing from some union members is optional for the union as a whole.
  for (const row of merged.values()) if (row.symbols.length < members.length) row.required = false;
  return [...merged];
}

/** The library object types inside a prop type: the type itself, a union member or an array item. */
function objectTypes(checker: ts.TypeChecker, type: ts.Type, seen = new Set<ts.Type>()): ts.Type[] {
  // Platform types such as `StyleProp` are recursive and not ours to expand.
  if (seen.has(type) || (type.aliasSymbol && !isOwn(type.aliasSymbol))) return [];
  seen.add(type);
  if (type.isUnion()) return type.types.flatMap((t) => objectTypes(checker, t, seen));
  if (checker.isArrayType(type)) return objectTypes(checker, checker.getTypeArguments(type as ts.TypeReference)[0]!, seen);
  const symbol = type.aliasSymbol ?? type.getSymbol();
  const isShape = symbol && isOwn(symbol) && type.getCallSignatures().length === 0 && type.getProperties().length > 0;
  return isShape ? [type] : [];
}

/** Field tables for every library object type reachable from a prop, outermost first. */
function shapesOf(checker: ts.TypeChecker, propName: string, values: ts.Type[], at: ts.Node): ShapeDoc[] {
  const shapes = new Map<string, ShapeDoc>();
  const queue = values.flatMap((v) => objectTypes(checker, v)).map((type) => ({ type, fallback: propName }));
  for (const { type, fallback } of queue) {
    const name = type.aliasSymbol?.getName() ?? fallback;
    if (shapes.has(name)) continue;
    const fields: FieldDoc[] = [];
    for (const [fieldName, row] of mergeProperties(checker, [type], at)) {
      if (row.types.size === 0) continue;
      fields.push({
        name: fieldName,
        type: [...row.types].join(" | "),
        required: row.required,
        defaultValue: defaultTag(checker, row.symbols),
        description: describeSymbols(checker, row.symbols),
      });
      queue.push(...row.values.flatMap((v) => objectTypes(checker, v)).map((t) => ({ type: t, fallback: fieldName })));
    }
    shapes.set(name, { name, fields });
  }
  return [...shapes.values()];
}

/** The props type of a component and the declaration it was read from. */
function component(checker: ts.TypeChecker, symbols: { name: string; symbol: ts.Symbol }[], name: string) {
  const found = symbols.find((s) => s.name === name)?.symbol;
  const decl = found?.valueDeclaration ?? found?.declarations?.[0];
  if (!found || !decl) return undefined;
  const param = checker.getTypeOfSymbolAtLocation(found, decl).getCallSignatures()[0]?.getParameters()[0];
  return { decl, paramType: param && checker.getTypeOfSymbolAtLocation(param, param.valueDeclaration ?? decl) };
}

export function extractProps(entry: string, names: string[]): Record<string, PropDoc[]> {
  const { checker, symbols } = moduleExports(entry);
  const result: Record<string, PropDoc[]> = {};

  for (const name of names) {
    const found = component(checker, symbols, name);
    if (!found) continue;
    const { decl, paramType } = found;
    if (!paramType) {
      result[name] = [];
      continue;
    }
    const members = paramType.isUnion() ? paramType.types : [paramType];
    const defaults = defaultsOf(checker, decl);

    const docs: PropDoc[] = [];
    let inheritedCount = 0;
    for (const [propName, info] of mergeProperties(checker, members, decl).sort(([a], [b]) => a.localeCompare(b))) {
      if (!info.symbols.some(isOwn)) {
        inheritedCount++;
        continue;
      }
      // `never` in every member: a removed name kept only so that using it fails to compile.
      if (info.types.size === 0) continue;
      const shapes = shapesOf(checker, propName, info.values, decl);
      docs.push({
        name: propName,
        type: [...info.types].join(" | "),
        required: info.required,
        defaultValue: defaults.get(propName) ?? defaultTag(checker, info.symbols),
        description: describeSymbols(checker, info.symbols),
        inherited: false,
        ...(shapes.length > 0 && { shapes }),
      });
    }
    if (inheritedCount > 0) docs.push({ inherited: true, from: "dom", count: inheritedCount });
    result[name] = docs;
  }
  return result;
}

/**
 * Optional props that show no default although a source file behind the component gives them one.
 * A deliberately cruder, textual second opinion on `defaultsOf`: it reads the component, the base
 * and core modules it imports, and looks for `{ name = value }` and `x.name ?? value`.
 */
export function undocumentedDefaults(entry: string, docs: Record<string, PropDoc[]>): string[] {
  const { checker, symbols } = moduleExports(entry);
  const importsOf = (file: ts.SourceFile) =>
    file.statements.flatMap((statement) => {
      if (!ts.isImportDeclaration(statement) || statement.importClause?.isTypeOnly) return [];
      const bindings = statement.importClause?.namedBindings;
      if (!bindings || !ts.isNamedImports(bindings)) return [];
      return bindings.elements.flatMap((el) => {
        let symbol = checker.getSymbolAtLocation(el.name);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        const target = symbol?.valueDeclaration?.getSourceFile();
        return target && /\/(_base\/|core\/src\/.*\/use-)/.test(target.fileName) ? [target] : [];
      });
    });

  const missing: string[] = [];
  for (const [name, props] of Object.entries(docs)) {
    const decl = component(checker, symbols, name)?.decl;
    if (!decl) continue;
    const files = new Set([decl.getSourceFile()]);
    for (const file of files) for (const next of importsOf(file)) files.add(next);
    const source = [...files].map((f) => f.text).join("\n");
    for (const prop of props) {
      if (prop.inherited || prop.required || prop.defaultValue !== null) continue;
      const key = prop.name.replace(/[^\w]/g, "\\$&");
      const pattern = new RegExp(`(?:[{,]\\s*"?${key}"?(?::\\s*\\w+)?\\s=\\s|\\b(?:p|o|props|rest)\\.${key}\\s*\\?\\?\\s)(?!undefined|null)`);
      if (pattern.test(source)) missing.push(`${name}.${prop.name}`);
    }
  }
  return missing;
}

/** The prop tables the site reads: one file per package. */
const OUTPUTS = [
  { entry: "packages/react/src/index.ts", file: "props.json" },
  { entry: "packages/react-native/src/index.ts", file: "props.native.json" },
];

function main() {
  for (const { entry: relative, file } of OUTPUTS) {
    const entry = resolve(REPO, relative);
    const out = resolve(import.meta.dirname, "../src/generated", file);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, `${JSON.stringify(extractProps(entry, componentNames(entry)), null, 2)}\n`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
