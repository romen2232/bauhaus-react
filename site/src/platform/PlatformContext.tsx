import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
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

function store(platform: Platform) {
  try {
    safeStorage()?.setItem(STORAGE_KEY, platform);
  } catch {
    // Blocked storage: the choice still holds for this session.
  }
}

/**
 * Which package the docs describe. Kept in localStorage so it survives visits; `?platform=` is read
 * once for shared links (and remembered, like a switch), then removed when the reader switches, so a
 * reload never undoes the choice. Switching keeps the path, the other params and the hash.
 */
export function PlatformProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [platform, setPlatformState] = useState<Platform>(() => resolveInitialPlatform(location.search, safeStorage()));

  // A shared link counts as a choice: remember the platform it opened on. Only the arrival URL matters.
  const [fromLink] = useState(() => {
    const value = new URLSearchParams(location.search).get(PARAM);
    return isPlatform(value) ? value : null;
  });
  useEffect(() => {
    if (fromLink) store(fromLink);
  }, [fromLink]);

  const { pathname, search, hash } = location;
  const setPlatform = useCallback(
    (next: Platform) => {
      setPlatformState(next);
      store(next);
      const params = new URLSearchParams(search);
      if (!params.has(PARAM)) return;
      params.delete(PARAM);
      const rest = params.toString();
      navigate({ pathname, search: rest ? `?${rest}` : "", hash }, { replace: true });
    },
    [navigate, pathname, search, hash],
  );

  const value = useMemo(() => ({ platform, setPlatform }), [platform, setPlatform]);
  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform(): PlatformValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error("usePlatform must be used inside <PlatformProvider>");
  return ctx;
}
