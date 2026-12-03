import { STAMP_PATH, stampText, type StampOwnProps } from "@bauhaus/core";
import { useId, type ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";
import { FILL_CLASSES } from "../../../lib/palette.js";

export type StampProps = Omit<ComponentProps<"div">, "color"> & StampOwnProps;

/** Circular rotating text badge. Size it with className. */
export function Stamp({ text, color = "yellow", spin = false, className, ...props }: StampProps) {
  // useId output can contain characters that break url(#id) references; keep it alphanumeric.
  const pathId = `bh-stamp-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      role="img"
      aria-label={text}
      className={cn("inline-block size-32 rounded-full border-2 border-current", FILL_CLASSES[color], className)}
      {...props}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className={cn("size-full", spin && "motion-safe:animate-bh-spin")}
      >
        <path id={pathId} d={STAMP_PATH} fill="none" />
        <text className="fill-current font-bh-display text-[10px] font-bold uppercase tracking-[0.2em]">
          <textPath href={`#${pathId}`}>{stampText(text)}</textPath>
        </text>
      </svg>
    </div>
  );
}
