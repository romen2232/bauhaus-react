import type { ChipOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";

export type ChipBaseProps = ComponentProps<"span"> & Pick<ChipOwnProps, "icon"> & {
  classes: { root: string; icon: string };
};

/** Internal: non-interactive metadata pill. */
export function ChipBase({ icon, classes, className, children, ...props }: ChipBaseProps) {
  return (
    <span className={cn(classes.root, className)} {...props}>
      {icon && (
        <span aria-hidden="true" className={classes.icon}>
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
