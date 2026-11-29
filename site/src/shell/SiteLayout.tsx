import { Outlet } from "react-router";
import { LookProvider } from "../look/LookContext";
import { MixProvider } from "../look/MixContext";
import { GITHUB, SiteHeader } from "./SiteHeader";

/** Root layout: Mix order (once per page load), look state, header, page outlet, footer. */
export function SiteLayout() {
  return (
    <MixProvider>
      <LookProvider>
        <div className="flex min-h-screen flex-col bg-bh-paper-white text-bh-ink">
          <SiteHeader />
          <main className="flex-1">
            <Outlet />
          </main>
          <footer className="border-t border-bh-rule px-4 py-6 font-bh-grotesk text-sm text-bh-muted-text md:px-8">
            bauhaus-react · MIT licensed ·{" "}
            <a
              href={GITHUB}
              className="underline underline-offset-4 hover:text-bh-ink"
            >
              GitHub
            </a>
          </footer>
        </div>
      </LookProvider>
    </MixProvider>
  );
}
