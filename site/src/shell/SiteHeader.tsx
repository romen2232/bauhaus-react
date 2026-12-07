import { Link, useLocation } from "react-router";
import { useLook } from "../look/LookContext";
import { LookSelect, RemixButton } from "./LookSelect";
import { PlatformSwitch } from "./PlatformSwitch";
import { TileMark } from "./TileMark";

// Colour leaves the header below sm (it stays in the docs menu) to make room for the package switch.
const NAV = [
  { label: "Docs", to: "/docs/getting-started/install", narrow: true },
  { label: "Colour", to: "/docs/colour", narrow: false },
] as const;

export const GITHUB = "https://github.com/romen2232/bauhaus-react";

const LINK = "font-bh-grotesk text-bh-muted-text hover:text-bh-ink motion-safe:transition-colors";

/**
 * Site chrome. Always Swiss: hairline rule, ink on white. One 64px row at every width (docs sticky
 * offsets assume it). The package switch beside the logo carries the package name.
 */
export function SiteHeader() {
  const { look } = useLook();
  // Only the landing page has screens to remix.
  const { pathname } = useLocation();
  const canRemix = look === "mix" && pathname === "/";
  return (
    <header className="sticky top-0 z-20 flex h-16 flex-nowrap items-center gap-x-2 border-b border-bh-ink bg-bh-paper-white px-3 sm:gap-x-6 sm:px-4 md:px-8 lg:gap-x-8">
      <Link to="/" className="flex shrink-0 items-center">
        <TileMark size={28} />
        <span className="sr-only">bauhaus-react</span>
      </Link>
      <PlatformSwitch />
      <nav aria-label="Main" className="flex min-w-0 items-center gap-3 sm:gap-6">
        {NAV.map((item) => (
          <Link key={item.to} to={item.to} className={item.narrow ? LINK : `${LINK} hidden sm:inline`}>
            {item.label}
          </Link>
        ))}
        <a href={GITHUB} className={`${LINK} hidden sm:inline`}>
          GitHub
        </a>
      </nav>
      <div className="ml-auto flex shrink-0 items-center gap-2">
        {canRemix && <RemixButton />}
        <LookSelect />
      </div>
    </header>
  );
}
