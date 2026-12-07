/** Open state every overlay shares: controlled (`isOpen`) or uncontrolled (`defaultOpen`). */
export type OverlayStateProps = {
  /** Controlled open state. Pair it with `onOpenChange`; omit it to let the component manage itself. */
  isOpen?: boolean;
  /**
   * Whether it starts open when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called with the requested state whenever the user opens or closes it. */
  onOpenChange?: (open: boolean) => void;
};

/** Native enter motion for an overlay, taken from the look's web motion literals. */
export type OverlayMotion = { durationMs: number; fromY: number; fade: true };
