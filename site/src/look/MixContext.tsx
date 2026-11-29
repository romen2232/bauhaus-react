import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { safeStorage } from "./LookContext";
import { parseMix, pickMix, serializeMix, type Mix } from "./mix";

export const MIX_STORAGE_KEY = "bauhaus-react:mix";

type MixStorage = Pick<Storage, "getItem" | "setItem">;

const MixContext = createContext<Mix | null>(null);

function readPrevious(storage: MixStorage | null): Mix | null {
  try {
    return parseMix(storage?.getItem(MIX_STORAGE_KEY) ?? null);
  } catch {
    return null; // Blocked storage: any mix is fine.
  }
}

export type MixProviderProps = {
  children: ReactNode;
  /** Use this mix instead of picking one (tests). */
  initial?: Mix;
  /** Randomness in [0, 1) for the pick. Defaults to `Math.random`. */
  random?: () => number;
  /** Where the last mix is remembered. Defaults to localStorage, or none when blocked. */
  storage?: MixStorage | null;
};

/**
 * Chooses the Mix look order once per page load and keeps it for the app's lifetime, so it survives
 * look switching and navigation. Mount it above the router's pages. The pick is a pure function of
 * the stored previous mix and `random`; the only side effect is an idempotent write after mount.
 */
export function MixProvider({ children, initial, random = Math.random, storage }: MixProviderProps) {
  const [store] = useState<MixStorage | null>(() => (storage === undefined ? safeStorage() : storage));
  const [mix] = useState<Mix>(() => initial ?? pickMix(readPrevious(store), random));

  useEffect(() => {
    try {
      store?.setItem(MIX_STORAGE_KEY, serializeMix(mix));
    } catch {
      // Blocked storage: the next visit simply picks any mix.
    }
  }, [store, mix]);

  return <MixContext.Provider value={mix}>{children}</MixContext.Provider>;
}

export function useMix(): Mix {
  const mix = useContext(MixContext);
  if (!mix) throw new Error("useMix must be used inside <MixProvider>");
  return mix;
}
