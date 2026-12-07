import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router";
import { safeStorage } from "../look/LookContext";

export const PLATFORMS = ["web", "native"] as const;
export type Platform = (typeof PLATFORMS)[number];

export const PACKAGE_NAME: Record<Platform, string> = { web: "bauhaus-react", native: "bauhaus-react-native" };

const PARAM = "platform";
const STORAGE_KEY = "bauhaus-react:platform";

function isPlatform(value: string | null): value is Platform {
  return value !== null && (PLATFORMS as readonly string[]).includes(value);
}

/** Precedence: URL (a shared link) > storage (the last visit) > "web". Invalid values and throwing storage fall through. */
export function resolveInitialPlatform(search: string, storage: Pick<Storage, "getItem"> | null): Platform {
  const fromUrl = new URLSearchParams(search).get(PARAM);
  if (isPlatform(fromUrl)) return fromUrl;
  try {
    const stored = storage?.getItem(STORAGE_KEY) ?? null;
    if (isPlatform(stored)) return stored;
  } catch {
    // Blocked storage: fall through to the default.
  }
  return "web";
}

type PlatformValue = { platform: Platform; setPlatform: (next: Platform) => void };

const PlatformContext = createContext<PlatformValue | null>(null);

/**
 * Which package the docs describe. Kept in localStorage so it survives visits; `?platform=` is read
 * once for shared links and removed when the reader switches, so a reload never undoes the choice.
 */
export function PlatformProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useSearchParams();
  const [platform, setPlatformState] = useState<Platform>(() =>
    resolveInitialPlatform(`?${params.toString()}`, safeStorage()),
  );

  const setPlatform = useCallback(
    (next: Platform) => {
      setPlatformState(next);
      try {
        safeStorage()?.setItem(STORAGE_KEY, next);
      } catch {
        // Blocked storage: the choice still holds for this session.
      }
      setParams(
        (prev) => {
          if (!prev.has(PARAM)) return prev;
          const copy = new URLSearchParams(prev);
          copy.delete(PARAM);
          return copy;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const value = useMemo(() => ({ platform, setPlatform }), [platform, setPlatform]);
  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform(): PlatformValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error("usePlatform must be used inside <PlatformProvider>");
  return ctx;
}
