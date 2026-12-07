import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { WEB_ONLY } from "../../../packages/core/src/manifest.ts";
import { PRINCIPLES } from "../landing/PrinciplesStrip";
import { useLook, type SingleLook } from "../look/LookContext";
import { PACKAGE_NAME, usePlatform, type Platform } from "../platform/PlatformContext";
import { LookRow, type RowSpec } from "./LookRow";
import { Playground } from "./Playground";
import { PropsTable, exportsComponent, propsFor, usePropsLoaded } from "./PropsTable";
import { copyFor, snippetFor } from "./registry/helpers";
import type { DocEntry, PlaygroundValues } from "./registry/types";

const SINGLE_LOOKS: readonly SingleLook[] = ["playful", "swiss", "soft"];
const LABEL: Record<SingleLook, string> = { playful: "Playful", swiss: "Swiss", soft: "Soft" };

const SOFT_BOX = "rounded-bh-soft border-2 p-4";
const H2 = "font-bh-grotesk text-2xl tracking-[-0.02em] scroll-mt-24";

/** Why a package lacks a component (check:parity's web-only list, or not exported yet); null when it has it. */
function missingFrom(platform: Platform, exportName: string): string | null {
  if (platform === "web") return null;
  const pkg = PACKAGE_NAME[platform];
  if (exportName in WEB_ONLY) return `${exportName} is not available in ${pkg}. ${WEB_ONLY[exportName]}`;
  return exportsComponent(exportName, platform) ? null : `${exportName} is not available in ${pkg} yet.`;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-4">
      <h2 id={`${id}-title`} className={H2}>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** One component's docs. Waits for the chosen package's prop tables, which decide what it documents. */
export function ComponentPage({ entry }: { entry: DocEntry }) {
  const { platform } = usePlatform();
  const { state, retry } = usePropsLoaded(platform);
  if (state !== "loaded") {
    return (
      <div className="px-4 py-8 md:px-8">
        <h1 className="font-bh-display text-5xl font-extrabold tracking-[-0.03em] md:text-7xl">{entry.title}</h1>
        {state === "loading" ? (
          <p role="status" className="mt-6 font-bh-mono text-xs uppercase tracking-[0.1em] text-bh-muted-text">
            Loading the {PACKAGE_NAME[platform]} docs
          </p>
        ) : (
          <div role="alert" className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <p>Could not load the {PACKAGE_NAME[platform]} docs. Check the connection, then try again.</p>
            <button type="button" onClick={retry} className="font-bh-display font-bold underline underline-offset-4">
              Try again
            </button>
          </div>
        )}
      </div>
    );
  }
  return <LoadedComponentPage entry={entry} />;
}

/** One component's docs: look rows, playground, generated props, do/don't, accessibility. */
function LoadedComponentPage({ entry }: { entry: DocEntry }) {
  const { look } = useLook();
  const { platform } = usePlatform();
  const copy = copyFor(entry, platform);
  const soft = look === "soft";
  const [values, setValues] = useState<PlaygroundValues>(() =>
    Object.fromEntries(entry.controls.map((c) => [c.prop, c.initial])),
  );

  const candidates: RowSpec[] = entry.agnostic
    ? [
        {
          id: "preview",
          label: "Preview",
          look: null,
          exportNames: entry.agnostic.exportNames,
          snippet: snippetFor(entry.agnostic, platform),
          demo: entry.agnostic.demo(values),
        },
      ]
    : SINGLE_LOOKS.flatMap((l) => {
        const demo = entry.looks?.[l];
        if (!demo || (look !== "mix" && look !== l)) return [];
        return [{ id: l, label: LABEL[l], look: l, exportNames: [demo.exportName], snippet: snippetFor(demo, platform), demo: demo.demo(values) }];
      });
  // A row stays while its package has at least one of its exports; each missing export says why.
  const missing = candidates.flatMap((row) => row.exportNames.flatMap((name) => missingFrom(platform, name) ?? []));
  const rows = candidates.flatMap((row) => {
    const exportNames = row.exportNames.filter((name) => missingFrom(platform, name) === null);
    return exportNames.length > 0 ? [{ ...row, exportNames }] : [];
  });
  const unavailable = !entry.agnostic && look !== "mix" && !entry.looks?.[look];
  const large = look !== "mix" && !entry.agnostic;

  // One props table per distinct set of docs: skins with identical props share a table.
  const tables = new Map<string, { names: string[]; docs: ReturnType<typeof propsFor> }>();
  for (const row of rows) {
    for (const name of row.exportNames) {
      const docs = propsFor(name, platform);
      const key = JSON.stringify(docs);
      const hit = tables.get(key);
      if (hit) hit.names.push(name);
      else tables.set(key, { names: [name], docs });
    }
  }

  const toc = [
    ...(copy.about ? [{ id: "about", label: "What it shows" }] : []),
    ...rows.map((r) => ({ id: `row-${r.id}`, label: r.label })),
    ...(entry.controls.length > 0 ? [{ id: "playground", label: "Playground" }] : []),
    ...(tables.size > 0 ? [{ id: "props", label: "Props" }] : []),
    ...(copy.dos.length + copy.donts.length > 0 ? [{ id: "do-dont", label: "Do / Don't" }] : []),
    ...(copy.a11y.length > 0 ? [{ id: "a11y", label: "Accessibility" }] : []),
  ];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 px-4 py-8 md:px-8 xl:grid-cols-[minmax(0,1fr)_11rem]">
      <article className="flex min-w-0 flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="font-bh-display text-5xl font-extrabold tracking-[-0.03em] md:text-7xl">{entry.title}</h1>
          <p className="max-w-xl text-lg text-bh-charcoal">{copy.purpose}</p>
          <ul className="flex flex-wrap gap-2">
            {entry.principles.map((id) => {
              const p = PRINCIPLES.find((x) => x.id === id);
              return (
                <li key={id}>
                  <Link
                    to={`/docs/principles#${id}`}
                    title={p?.title}
                    className="border border-bh-ink px-2 py-0.5 font-bh-mono text-[11px] uppercase tracking-[0.1em] hover:bg-bh-ink hover:text-bh-paper"
                  >
                    {id.toUpperCase()}
                  </Link>
                </li>
              );
            })}
          </ul>
        </header>

        {platform === "native" && rows.length > 0 && (
          <p className="max-w-xl border-l-4 border-bh-ink pl-3 text-sm text-bh-charcoal">
            Previews on this page render bauhaus-react in the browser; bauhaus-react-native draws the same design with React
            Native views. Code and props below are the native ones. See the{" "}
            <Link to="/docs/getting-started/install#platform-differences" className="underline underline-offset-4">
              platform differences
            </Link>
            .
          </p>
        )}

        {copy.about && (
          <Section id="about" title="What it shows">
            {copy.about.map((t) => (
              <p key={t} className="max-w-xl leading-relaxed text-bh-charcoal">
                {t}
              </p>
            ))}
          </Section>
        )}

        <div className="flex flex-col gap-6">
          {rows.map((row) => (
            <LookRow key={row.id} row={row} large={large} />
          ))}
          {missing.map((text) => (
            <p key={text} className={`border border-bh-rule p-6 text-bh-muted-text ${soft ? "rounded-bh-soft" : ""}`}>
              {text}
            </p>
          ))}
          {unavailable && <p className={`border border-bh-rule p-6 text-bh-muted-text ${look === "soft" ? "rounded-bh-soft" : ""}`}>Not available in this look</p>}
        </div>

        {entry.controls.length > 0 && (
          <Section id="playground" title="Playground">
            <Playground controls={entry.controls} values={values} onChange={(prop, v) => setValues((prev) => ({ ...prev, [prop]: v }))} />
          </Section>
        )}

        {tables.size > 0 && (
          <Section id="props" title="Props">
            <div className="flex flex-col gap-8">
              {[...tables.values()].map(({ names, docs }) => (
                <div key={names.join()} className="flex flex-col gap-2">
                  <h3 className="font-bh-mono text-sm">{names.join(", ")}</h3>
                  <PropsTable docs={docs} />
                </div>
              ))}
            </div>
          </Section>
        )}

        {copy.dos.length + copy.donts.length > 0 && (
          <Section id="do-dont" title="Do / Don't">
            <div className="grid gap-6 md:grid-cols-2">
              <ul data-testid="do-list" className={`flex flex-col gap-3 ${soft ? `${SOFT_BOX} border-bh-ink` : "border-t-4 border-bh-ink pt-3"}`}>
                {copy.dos.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <ul data-testid="dont-list" className={`flex flex-col gap-3 ${soft ? `${SOFT_BOX} border-bh-red` : "border-t-4 border-bh-red pt-3"}`}>
                {copy.donts.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Section>
        )}

        {copy.a11y.length > 0 && (
          <Section id="a11y" title="Accessibility">
            <ul className="flex list-disc flex-col gap-2 pl-5 text-bh-charcoal">
              {copy.a11y.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Section>
        )}
      </article>

      <nav aria-label="On this page" className="sticky top-24 hidden self-start font-bh-grotesk text-sm xl:block">
        <p className="mb-2 font-bh-mono text-xs uppercase tracking-[0.1em]">On this page</p>
        <ul className="flex flex-col gap-1.5 border-l border-bh-rule pl-3">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-bh-muted-text hover:text-bh-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
