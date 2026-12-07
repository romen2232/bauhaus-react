// react-native-web ships no type declarations; the shim in ./react-native.ts only wraps a few exports.
declare module "react-native-web" {
  import type { ComponentType } from "react";
  type Host = ComponentType<Record<string, unknown>>;
  export const View: Host;
  export const Text: Host;
  export const Pressable: Host;
  export const TextInput: Host;
  export const Linking: { openURL: (url: string) => Promise<void> } & Record<string, unknown>;
}
