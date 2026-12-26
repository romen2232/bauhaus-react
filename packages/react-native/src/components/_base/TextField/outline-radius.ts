import type { ViewStyle } from "react-native";

const RADIUS_KEYS = ["borderRadius", "borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] as const;

/** The input's corners, for the box that draws its outline. Nothing when the box already rounds itself. */
export function outlineRadius(input: ViewStyle, control: ViewStyle): ViewStyle {
  if (RADIUS_KEYS.some((key) => control[key] !== undefined)) return {};
  return Object.fromEntries(RADIUS_KEYS.filter((key) => input[key] !== undefined).map((key) => [key, input[key]]));
}
