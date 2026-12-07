import { Link } from "react-router";
import { useLook } from "../look/LookContext";
import { surfaceRadius } from "../look/surfaceRadius";
import { Hero } from "./hero/Hero";
import { InstallSteps } from "./InstallSteps";
import { MosaicBand } from "./mosaic/MosaicBand";
import { NativeShowcase } from "./native/NativeShowcase";
import { PrinciplesStrip } from "./PrinciplesStrip";
import { LookScreens } from "./screens/LookScreens";

export function LandingPage() {
  const { look } = useLook();
  return (
    <>
      <Hero />
      <MosaicBand />
      <LookScreens />
      <NativeShowcase />
      <PrinciplesStrip />
      <InstallSteps />
      <div
        data-testid="cta"
        className={`bg-bh-ink px-4 py-12 text-center md:px-8 ${look === "soft" ? `mx-4 mb-8 md:mx-8 ${surfaceRadius(look)}` : "border-t border-bh-ink"}`}
      >
        <Link to="/docs/getting-started/install" className="font-bh-grotesk text-4xl tracking-[-0.03em] text-bh-paper underline underline-offset-8 md:text-6xl">
          Read the docs
        </Link>
        <p className="mt-10 font-bh-body text-bh-paper">
          Contact:{" "}
          <a href="mailto:romenmedbel@gmail.com" className="underline underline-offset-4">
            romenmedbel@gmail.com
          </a>
        </p>
      </div>
    </>
  );
}
