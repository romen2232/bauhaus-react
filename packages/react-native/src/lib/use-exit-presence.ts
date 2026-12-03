import { useEffect, useState } from "react";

/**
 * Keeps an overlay mounted for `durationMs` after it closes, so an exit animation can play.
 * With a zero duration it unmounts in the same render.
 */
export function useExitPresence(isOpen: boolean, durationMs: number): { mounted: boolean; closing: boolean } {
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [lingering, setLingering] = useState(false);
  // Derive "just closed" during render so there is no frame where the overlay is already gone.
  if (prevOpen !== isOpen) {
    setPrevOpen(isOpen);
    setLingering(!isOpen && durationMs > 0);
  }
  useEffect(() => {
    if (!lingering) return;
    const id = setTimeout(() => setLingering(false), durationMs);
    return () => clearTimeout(id);
  }, [lingering, durationMs]);
  const closing = !isOpen && lingering;
  return { mounted: isOpen || closing, closing };
}
