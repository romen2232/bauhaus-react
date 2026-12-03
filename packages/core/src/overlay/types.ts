/** Open state every overlay shares: controlled (`isOpen`) or uncontrolled (`defaultOpen`). */
export type OverlayStateProps = {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Native enter motion for an overlay, taken from the look's web motion literals. */
export type OverlayMotion = { durationMs: number; fromY: number; fade: true };
