import { cn } from "../../../lib/cn.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardSwissProps = Omit<StackCardBaseProps, "classes"> & {
  /** Draw the spine in the Swiss accent instead of ink. Use it for at most one card per view. */
  accent?: boolean;
};

const SPINE = "absolute inset-y-0 left-0 w-0.5";

const CLASSES = {
  root: "relative flex items-center gap-4 border border-bh-rule py-4 pr-4 pl-6 text-bh-ink",
  body: "flex-1 font-bh-grotesk",
  action: "shrink-0",
};

/** Swiss list card with a 2px ink spine; the accent spine is opt-in via `accent`. */
export function StackCardSwiss({ accent = false, ...props }: StackCardSwissProps) {
  return <StackCardBase {...props} classes={{ ...CLASSES, spine: cn(SPINE, accent ? "bg-bh-accent" : "bg-bh-ink") }} />;
}
