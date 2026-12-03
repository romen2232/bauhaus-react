export type UseButtonOptions = { disabled?: boolean; href?: string };

/** Behaviour shared by both platforms: what the button is, and whether a handler may run. */
export function useButton(o: UseButtonOptions): {
  kind: "button" | "link";
  isDisabled: boolean;
  guard<F extends (...args: never[]) => unknown>(handler?: F): F | undefined;
} {
  const isDisabled = o.disabled === true;
  return {
    kind: o.href !== undefined ? "link" : "button",
    isDisabled,
    guard: (handler) => (isDisabled ? undefined : handler),
  };
}
