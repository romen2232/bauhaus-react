import { useEffect, useRef, useState, type ComponentType } from "react";
import { Link } from "react-router";
import { useLook, type SingleLook } from "../../look/LookContext";
import { surfaceRadius } from "../../look/surfaceRadius";
import { usePlatform } from "../../platform/PlatformContext";
import { CopyButton } from "../../shell/CopyButton";

export type PhonesProps = { looks: SingleLook[] };
export type PhonesModule = { default: ComponentType<PhonesProps> };

const loadPhones = (): Promise<PhonesModule> => import("./NativePhones");

const INSTALL = "npm install bauhaus-react-native";
const ALL: SingleLook[] = ["playful", "swiss", "soft"];

type State = { status: "waiting" } | { status: "ready"; Phones: ComponentType<PhonesProps> } | { status: "failed" };

/**
 * The native package on the landing page. Its previews (react-native-web and the native sources,
 * a separate chunk) load only when the section nears the screen, so the first paint never pays for them.
 */
export function NativeShowcase({ load = loadPhones }: { load?: () => Promise<PhonesModule> }) {
  const { look } = useLook();
  const { setPlatform } = usePlatform();
  const anchor = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>({ status: "waiting" });

  useEffect(() => {
    let live = true;
    const start = () =>
      load().then(
        (mod) => live && setState({ status: "ready", Phones: mod.default }),
        () => live && setState({ status: "failed" }),
      );
    if (typeof IntersectionObserver === "undefined") {
      start();
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          observer.disconnect();
          start();
        },
        { rootMargin: "600px 0px" },
      );
      if (anchor.current) observer.observe(anchor.current);
      return () => {
        live = false;
        observer.disconnect();
      };
    }
    return () => {
      live = false;
    };
  }, [load]);

  const looks = look === "mix" ? ALL : [look];
  return (
    <section aria-labelledby="native-title" className="border-t border-bh-ink bg-bh-paper-white px-4 py-12 md:px-8">
      <div className="flex max-w-3xl flex-col gap-4">
        <h2 id="native-title" className="font-bh-grotesk text-4xl tracking-[-0.03em] md:text-6xl">
          On React Native
        </h2>
        <p className="font-bh-body text-lg text-bh-charcoal">
          bauhaus-react-native has every component in the same three looks, for Expo and bare React Native apps. The phones below
          are rendered with bauhaus-react-native through react-native-web, so you can press them.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span className={`flex items-center gap-3 bg-bh-ink px-4 py-2 font-bh-mono text-sm text-bh-paper ${surfaceRadius(look)}`}>
            <code>{INSTALL}</code>
            <CopyButton text={INSTALL} className="underline underline-offset-4" />
          </span>
          <Link
            to="/docs/getting-started/install"
            onClick={() => setPlatform("native")}
            className="font-bh-grotesk underline underline-offset-4 hover:text-bh-red"
          >
            Read the React Native docs
          </Link>
        </div>
      </div>
      <div ref={anchor} className="mt-10 flex gap-8 overflow-x-auto pb-4 lg:justify-center">
        {state.status === "ready" ? (
          <state.Phones looks={looks} />
        ) : (
          <div
            data-testid="native-placeholder"
            className="flex h-[600px] w-[300px] shrink-0 items-center justify-center border border-bh-rule font-bh-mono text-xs uppercase tracking-[0.1em] text-bh-muted-text"
          >
            {state.status === "failed" ? "The native previews could not load" : "Loading native previews"}
          </div>
        )}
      </div>
    </section>
  );
}
