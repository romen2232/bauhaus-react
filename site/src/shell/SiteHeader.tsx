import { Link } from "react-router";
import { LookSelect } from "./LookSelect";
import { TileMark } from "./TileMark";

const NAV = [
  { label: "Docs", to: "/docs/getting-started/install" },
  { label: "Colour", to: "/docs/colour" },
] as const;

export const GITHUB = "https://github.com/romen2232/bauhaus-react";

const LINK = "font-bh-grotesk text-bh-muted-text hover:text-bh-ink motion-safe:transition-colors";

/** Site chrome. Always Swiss: hairline rule, ink on white. One 64px row at every width (docs sticky offsets assume it). */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 flex-nowrap items-center gap-x-4 border-b border-bh-ink bg-bh-paper-white px-4 sm:gap-x-8 md:px-8">
      <Link to="/" className="flex shrink-0 items-center gap-2 font-bh-display text-lg font-extrabold tracking-[-0.02em]">
        <TileMark size={28} />
        <span className="sr-only sm:not-sr-only">bauhaus-react</span>
      </Link>
      <nav aria-label="Main" className="flex min-w-0 items-center gap-4 sm:gap-6">
        {NAV.map((item) => (
          <Link key={item.to} to={item.to} className={LINK}>
            {item.label}
          </Link>
        ))}
        <a href={GITHUB} className={`${LINK} hidden sm:inline`}>
          GitHub
        </a>
      </nav>
      <div className="ml-auto shrink-0">
        <LookSelect />
      </div>
    </header>
  );
}
