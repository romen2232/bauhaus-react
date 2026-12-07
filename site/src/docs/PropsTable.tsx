import { Fragment, useCallback, useEffect, useState } from "react";
import type { PropDoc, ShapeDoc } from "../../scripts/extract-props.ts";
import { useLook } from "../look/LookContext";
import propsJson from "../generated/props.json";
import type { Platform } from "../platform/PlatformContext";

type Tables = Record<string, PropDoc[]>;

// The web tables ship with the page. The native ones are a separate chunk, fetched the first time
// the docs show bauhaus-react-native, so web readers never download them.
const LOADED: Partial<Record<Platform, Tables>> = { web: propsJson as unknown as Tables };
const LOADERS: Record<Platform, () => Promise<Tables>> = {
  web: async () => LOADED.web!,
  native: async () => (await import("../generated/props.native.json")).default as unknown as Tables,
};

export function propsLoaded(platform: Platform): boolean {
  return LOADED[platform] !== undefined;
}

export async function loadProps(platform: Platform): Promise<void> {
  LOADED[platform] ??= await LOADERS[platform]();
}

export type PropsStatus = { state: "loading" | "loaded" | "failed"; retry: () => void };

/** Loads a package's prop tables if needed. A failed load (a chunk lost to a deploy, a dropped connection) can be retried. */
export function usePropsLoaded(platform: Platform): PropsStatus {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState<{ platform: Platform; attempt: number } | null>(null);
  const [, rerender] = useState(0);
  const loaded = propsLoaded(platform);
  useEffect(() => {
    if (loaded) return;
    let live = true;
    loadProps(platform).then(
      () => live && rerender((n) => n + 1),
      () => live && setFailed({ platform, attempt }),
    );
    return () => {
      live = false;
    };
  }, [loaded, platform, attempt]);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const state = loaded ? "loaded" : failed?.platform === platform && failed.attempt === attempt ? "failed" : "loading";
  return { state, retry };
}

function tables(platform: Platform): Tables {
  const found = LOADED[platform];
  if (!found) throw new Error(`${platform} props are not loaded: await loadProps("${platform}") or use usePropsLoaded`);
  return found;
}

/** The generated props of one export in one package. Empty when that package does not export it. */
export function propsFor(exportName: string, platform: Platform = "web"): PropDoc[] {
  return tables(platform)[exportName] ?? [];
}

/** Whether a package exports a component of this name. */
export function exportsComponent(exportName: string, platform: Platform): boolean {
  return exportName in tables(platform);
}

/** TSDoc marks identifiers with backticks; show those as inline code. */
function Notes({ text }: { text: string }) {
  return text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="font-bh-mono text-xs">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

/** The fields of an object type a prop accepts, listed under the prop that takes it. */
function ShapeTable({ shape }: { shape: ShapeDoc }) {
  return (
    <table aria-label={`${shape.name} fields`} className="w-full border-collapse text-left">
      <caption aria-hidden="true" className="pb-1 text-left font-bh-mono text-xs uppercase tracking-[0.1em]">
        {shape.name} fields
      </caption>
      <tbody>
        {shape.fields.map((f) => (
          <tr key={f.name} className="border-t border-bh-rule align-top">
            <th scope="row" className="py-1 pr-4 font-bh-mono font-normal">{f.name}</th>
            <td className="max-w-xs break-words py-1 pr-4 font-bh-mono text-xs text-bh-charcoal">{f.type}</td>
            <td className="py-1 pr-4 font-bh-mono text-xs">{f.defaultValue ?? "—"}</td>
            <td className="py-1 text-bh-charcoal">
              {f.required && <span className="mr-2 font-bh-mono text-xs uppercase">required</span>}
              <Notes text={f.description} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Props generated from the library's TypeScript types at build time, with the fields of object and
 * item types spelled out under their prop. Inherited DOM props are one line.
 */
export function PropsTable({ docs }: { docs: PropDoc[] }) {
  const { look } = useLook();
  const own = docs.filter((d): d is Extract<PropDoc, { inherited: false }> => !d.inherited);
  const inherited = docs.find((d): d is Extract<PropDoc, { inherited: true }> => d.inherited);
  return (
    <div data-testid="props-table" className={`overflow-x-auto ${look === "soft" ? "rounded-bh-soft border border-bh-rule px-4" : ""}`}>
      <table className="w-full border-collapse text-left font-bh-body text-sm">
        <thead>
          <tr className="border-b border-bh-ink font-bh-mono text-xs uppercase tracking-[0.1em]">
            <th scope="col" className="py-2 pr-4">Prop</th>
            <th scope="col" className="py-2 pr-4">Type</th>
            <th scope="col" className="py-2 pr-4">Default</th>
            <th scope="col" className="py-2">Notes</th>
          </tr>
        </thead>
        <tbody>
          {own.map((d) => (
            <Fragment key={d.name}>
              <tr className={`align-top ${d.shapes ? "" : "border-b border-bh-rule"}`}>
                <td className="py-2 pr-4 font-bh-mono">{d.name}</td>
                <td className="max-w-xs break-words py-2 pr-4 font-bh-mono text-xs text-bh-charcoal">{d.type}</td>
                <td className="py-2 pr-4 font-bh-mono text-xs">{d.defaultValue ?? "—"}</td>
                <td className="py-2 text-bh-charcoal">
                  {d.required && <span className="mr-2 font-bh-mono text-xs uppercase">required</span>}
                  <Notes text={d.description} />
                </td>
              </tr>
              {d.shapes && (
                <tr className="border-b border-bh-rule">
                  <td colSpan={4} className="pb-3 pl-4">
                    <div className="flex flex-col gap-4 border-l-2 border-bh-rule pl-4">
                      {d.shapes.map((shape) => (
                        <ShapeTable key={shape.name} shape={shape} />
                      ))}
                    </div>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
      {inherited && (
        <p className="mt-3 text-sm text-bh-muted-text">
          Inherits {inherited.count} DOM props from the underlying element.
        </p>
      )}
    </div>
  );
}
