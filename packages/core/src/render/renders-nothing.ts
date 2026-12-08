import type { ReactNode } from "react";

/** True for an omitted slot value: `undefined`, `null`, `false` or an empty string. `0` renders. */
export const rendersNothing = (n: ReactNode): boolean => n === undefined || n === null || n === false || n === "";
