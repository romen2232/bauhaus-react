import type { GestureResponderEvent } from "react-native";
import { Linking } from "react-native";

type Options = { href?: string; onPress?: (e: GestureResponderEvent) => void; disabled?: boolean };

/** One press handler for every pressable: runs `onPress`, then opens `href`. Nothing while disabled. */
export function useLinkPress({ href, onPress, disabled }: Options): ((e: GestureResponderEvent) => void) | undefined {
  if (disabled || (href === undefined && onPress === undefined)) return undefined;
  return (e) => {
    onPress?.(e);
    // A relative or otherwise unopenable href rejects; there is nothing to recover, so swallow it.
    if (href !== undefined) Linking.openURL(href).catch(() => {});
  };
}
