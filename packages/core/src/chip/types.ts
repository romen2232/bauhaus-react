import type { ReactNode } from "react";

export type ChipOwnProps = {
  /** Optional leading icon; decorative. */
  icon?: ReactNode;
  /** Text of the chip. */
  children: ReactNode;
};
