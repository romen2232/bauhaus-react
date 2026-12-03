import { clampProgress } from "@bauhaus/core";
import type { ProgressRuleOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";
import { BG_CLASSES } from "../../../lib/palette.js";

export type ProgressRuleProps = Omit<ComponentProps<"div">, "color"> & ProgressRuleOwnProps;

/** Thin track with a filled segment (aboutUs). */
export function ProgressRule({ value, label, color = "blue", className, ...props }: ProgressRuleProps) {
  const v = clampProgress(value);
  const a11y =
    label === undefined
      ? { "aria-hidden": true as const }
      : {
          role: "progressbar",
          "aria-label": label,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Math.round(v * 100),
        };
  return (
    <div className={cn("relative h-0.5 w-full bg-bh-rule", className)} {...a11y} {...props}>
      <div className={cn("absolute inset-y-0 left-0", BG_CLASSES[color])} style={{ width: `${v * 100}%` }} />
    </div>
  );
}
