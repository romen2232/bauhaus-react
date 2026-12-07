import type { ReactNode } from "react";
import type { SingleLook } from "../../look/LookContext";

/**
 * One class set per look. Playful and Swiss screens are sharp full-width bands; a Soft screen is
 * its own rounded container with side gutters, so no row mixes corner styles.
 */
const FRAME: Record<SingleLook, string> = {
  // The last sharp screen drops its rule: the next section draws its own top rule.
  playful: "overflow-hidden border-b-2 border-bh-ink bg-bh-paper last:border-b-0",
  swiss: "border-b border-bh-ink bg-bh-paper-white last:border-b-0",
  // Flex margins do not collapse: a soft screen right after another keeps a single gutter.
  soft: "mx-4 my-6 overflow-hidden rounded-bh-soft bg-bh-sand p-4 sm:p-6 md:mx-8 md:p-10 [[data-look=soft]+&]:mt-0",
};

/** Padding of the content inside a sharp screen (Soft pads its own container). */
export const SHARP_PAD = "px-4 py-10 md:px-8";

/** A labelled region for one screen in one look. */
export function ScreenFrame({ name, look, children }: { name: string; look: SingleLook; children: ReactNode }) {
  return (
    <section aria-label={name} data-look={look} className={FRAME[look]}>
      {children}
    </section>
  );
}
