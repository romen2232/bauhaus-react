import type { BigNumberOwnProps, NumberColor } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";

export type { NumberColor };

export type BigNumberProps = Omit<ComponentProps<"div">, "color"> & BigNumberOwnProps;

const COLORS: Record<NumberColor, string> = {
  ink: "text-bh-ink",
  red: "text-bh-red",
  blue: "text-bh-blue",
};

/** A numeral as the hero: optional label above, caption below. */
export function BigNumber({ value, label, caption, color = "ink", className, ...props }: BigNumberProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {label !== undefined && <p className="font-bh-body text-xs uppercase tracking-[0.1em]">{label}</p>}
      <p className={cn("font-bh-display text-7xl leading-none tabular-nums", COLORS[color])}>{value}</p>
      {caption !== undefined && <p className="font-bh-body text-sm text-bh-muted-text">{caption}</p>}
    </div>
  );
}
