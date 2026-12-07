import { PACKAGE_NAME, PLATFORMS, usePlatform } from "../platform/PlatformContext";

const SHORT = { web: "Web", native: "Native" } as const;

/**
 * Header switch between the bauhaus-react and bauhaus-react-native docs. Full package names from lg;
 * below that "Web" and "Native" keep the 64px header on one row (the title carries the full name).
 */
export function PlatformSwitch() {
  const { platform, setPlatform } = usePlatform();
  return (
    <div role="group" aria-label="Package" className="flex shrink-0 border border-bh-ink font-bh-grotesk text-xs sm:text-sm">
      {PLATFORMS.map((p) => {
        const pressed = platform === p;
        return (
          <button
            key={p}
            type="button"
            aria-pressed={pressed}
            title={PACKAGE_NAME[p]}
            onClick={() => setPlatform(p)}
            className={`px-1.5 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bh-ink sm:px-2 ${pressed ? "bg-bh-ink text-bh-paper-white" : "text-bh-ink hover:bg-bh-paper"}`}
          >
            <span className="lg:hidden">{SHORT[p]}</span>
            <span className="hidden lg:inline">{PACKAGE_NAME[p]}</span>
          </button>
        );
      })}
    </div>
  );
}
