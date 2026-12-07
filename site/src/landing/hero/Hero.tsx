import { useEffect, useRef, useState } from "react";
import { DisplayHeading, Shape, createToastQueue, type ShapeProps } from "bauhaus-react";
import { PACKAGES, type DownloadTotals } from "../../../scripts/npm-downloads";
import { LOOKS, useLook, type SingleLook } from "../../look/LookContext";
import { useReducedMotion } from "../../look/useReducedMotion";
import { usePlatform, type Platform } from "../../platform/PlatformContext";
import { HERO_KIT, heroLook } from "./heroKit";
import { ShapeWipe, WIPE_MS, type WipeKind } from "./ShapeWipe";

const INSTALL: Record<Platform, string> = { web: "pnpm add bauhaus-react", native: "npm install bauhaus-react-native" };
const CYCLE: readonly SingleLook[] = LOOKS.filter((l): l is SingleLook => l !== "mix");
const WIPE_KINDS: readonly WipeKind[] = ["circle", "square", "triangle"];
const PANEL: Record<SingleLook, string> = {
  playful: "bg-bh-blue",
  swiss: "border border-bh-ink bg-bh-paper-white",
  soft: "rounded-bh-soft bg-bh-sand",
};
// Soft's default charcoal card is too heavy on the sand panel: keep the hero cards on paper.
const STAT_CARD: Record<SingleLook, string> = { playful: "", swiss: "", soft: "bg-bh-paper text-bh-ink" };
const CODE: Record<SingleLook, string> = {
  playful: "border-2 border-bh-ink bg-bh-paper-white",
  swiss: "border border-bh-ink bg-bh-paper-white",
  soft: "rounded-bh-soft bg-bh-charcoal text-bh-paper",
};

// Colour follows the Kandinsky pairing; Swiss keeps to ink and one red accent.
const SHAPES: readonly { kind: "square" | "circle" | "triangle"; color: ShapeProps["color"]; swiss: ShapeProps["color"] }[] = [
  { kind: "square", color: "red", swiss: "red" },
  { kind: "circle", color: "blue", swiss: "ink" },
  { kind: "triangle", color: "yellow", swiss: "ink" },
];

const label = (look: SingleLook) => look[0]!.toUpperCase() + look.slice(1);

export type HeroProps = {
  /** npm download totals; defaults to the numbers read when the site was built. */
  downloads?: DownloadTotals;
};

/** Landing hero: giant type on one side, a live mini-app that re-skins with the selected look on the other. */
export function Hero({ downloads = __NPM_DOWNLOADS__ }: HeroProps) {
  const { look, setLook } = useLook();
  const { platform } = usePlatform();
  const install = INSTALL[platform];
  const reduced = useReducedMotion();
  const target = heroLook(look);
  const [shown, setShown] = useState<SingleLook>(target);
  const [wipe, setWipe] = useState<{ id: number; kind: WipeKind; to: SingleLook } | null>(null);
  const [copied, setCopied] = useState(false);
  const [queue] = useState(() => createToastQueue());
  const shownRef = useRef(shown);
  const targetRef = useRef(target);
  const wipes = useRef(0);

  useEffect(() => {
    shownRef.current = shown;
  }, [shown]);

  useEffect(() => {
    targetRef.current = target;
    if (target === shownRef.current) {
      // Back on the look that is already shown (quick clicks): drop any wipe still heading elsewhere.
      setWipe(null);
      return;
    }
    if (reduced) {
      setShown(target);
      return;
    }
    const id = wipes.current++;
    setWipe({ id, kind: WIPE_KINDS[id % WIPE_KINDS.length]!, to: target });
    const swap = setTimeout(() => setShown(target), WIPE_MS / 2);
    const clear = setTimeout(() => setWipe(null), WIPE_MS + 150);
    return () => {
      clearTimeout(swap);
      clearTimeout(clear);
    };
  }, [target, reduced]);

  // Announce on any change of the shown look after mount (including back/forward): a visible re-skin is announced.
  // First paint and deep links are not, so a screen reader does not hear it on every visit.
  const announced = useRef(shown);
  useEffect(() => {
    if (announced.current === shown) return;
    announced.current = shown;
    queue({ title: `${label(shown)} look`, description: "Same components, new skin.", timeout: 2500, tone: "yellow" });
  }, [queue, shown]);

  const kit = HERO_KIT[shown];
  const cycleNext = () => setLook(CYCLE[(CYCLE.indexOf(target) + 1) % CYCLE.length]!);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(install);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: the command stays selectable on the page.
    }
  };

  return (
    <section aria-label="Introduction" className="grid items-center gap-10 bg-bh-paper px-4 py-10 md:px-8 md:py-16 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col items-start gap-6">
        <DisplayHeading as="h1" size="2xl" className="hyphens-none lg:text-5xl xl:text-6xl 2xl:text-7xl">
          <span className="block">One idea.</span> <span className="block text-bh-red">Three looks.</span>
        </DisplayHeading>
        <p className="max-w-md font-bh-body text-lg text-bh-charcoal">
          Bauhaus components for React on the web and React Native. Flat colour, primitive shapes, hard geometry. Pick a look, or mix them.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <kit.Button onClick={cycleNext}>Try it</kit.Button>
          <span className={`flex items-center gap-3 px-4 py-2 font-bh-mono text-sm ${CODE[shown]}`}>
            <code>{install}</code>
            <button type="button" onClick={copy} aria-label="Copy install command" className="underline underline-offset-4">
              {copied ? "Copied" : "Copy"}
            </button>
          </span>
        </div>
      </div>

      <div data-testid="hero-app" data-look={shown} className={`relative min-w-0 overflow-hidden p-6 md:p-8 ${PANEL[shown]}`}>
        <div className="flex flex-col gap-5">
          <kit.Card header="Total npm downloads" className={STAT_CARD[shown]}>
            <dl className="flex flex-wrap gap-x-10 gap-y-4">
              {PACKAGES.map((name) => (
                <div key={name} className="flex flex-col-reverse">
                  <dt className="font-bh-mono text-sm">{name}</dt>
                  <dd className="font-bh-display text-4xl font-bold">
                    {downloads[name]?.toLocaleString("en-US") ?? (
                      <>
                        <span aria-hidden="true">{"\u2014"}</span>
                        <span className="sr-only">Not available</span>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </kit.Card>
          <kit.Card className={STAT_CARD[shown]}>
            <div data-testid="hero-shapes" aria-hidden="true" className="flex items-center justify-around gap-4 py-2">
              {SHAPES.map((shape) => (
                <Shape key={shape.kind} kind={shape.kind} color={shown === "swiss" ? shape.swiss : shape.color} className="size-16 md:size-20" />
              ))}
            </div>
          </kit.Card>
        </div>
        <kit.ToastRegion queue={queue} placement="bottom" className="absolute" />
        {wipe && (
          <ShapeWipe
            key={wipe.id}
            kind={wipe.kind}
            onDone={() => {
              // Always land on the look that is currently selected, not the one this wipe started for.
              setShown(targetRef.current);
              setWipe(null);
            }}
          />
        )}
      </div>
    </section>
  );
}
