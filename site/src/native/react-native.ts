// `react-native` for the site's native previews: react-native-web, plus the few places where it
// must behave like a device rather than a browser.
import { createElement, type ComponentType } from "react";
import * as Web from "react-native-web";

export * from "react-native-web";

type Props = Record<string, unknown> & {
  accessibilityState?: Record<string, unknown>;
  accessibilityValue?: Record<string, unknown>;
  accessibilityElementsHidden?: boolean;
  importantForAccessibility?: string;
};

const STATE = { checked: "aria-checked", disabled: "aria-disabled", selected: "aria-selected", expanded: "aria-expanded", busy: "aria-busy" };
const VALUE = { min: "aria-valuemin", max: "aria-valuemax", now: "aria-valuenow", text: "aria-valuetext" };

/**
 * react-native-web reads `aria-*` but has dropped `accessibilityState` and `accessibilityValue`, which the library
 * uses, and ignores the iOS and Android ways of hiding a view (`accessibilityElementsHidden`,
 * `importantForAccessibility="no-hide-descendants"`). It still maps `accessibilityLiveRegion` itself.
 */
function toAria({ accessibilityState, accessibilityValue, accessibilityElementsHidden, importantForAccessibility, ...props }: Props): Record<string, unknown> {
  const aria: Record<string, unknown> = {};
  if (accessibilityElementsHidden === true || importantForAccessibility === "no-hide-descendants") aria["aria-hidden"] = true;
  for (const [key, attr] of Object.entries(STATE)) if (accessibilityState?.[key] !== undefined) aria[attr] = accessibilityState[key];
  for (const [key, attr] of Object.entries(VALUE)) if (accessibilityValue?.[key] !== undefined) aria[attr] = accessibilityValue[key];
  return { ...aria, ...props };
}

const withAria = (Component: ComponentType<Record<string, unknown>>, name: string) => {
  const Wrapped = (props: Props) => createElement(Component, toAria(props));
  Wrapped.displayName = name;
  return Wrapped;
};

export const View = withAria(Web.View, "View");
export const Text = withAria(Web.Text, "Text");
export const Pressable = withAria(Web.Pressable, "Pressable");
export const TextInput = withAria(Web.TextInput, "TextInput");

/**
 * On a device, `Linking.openURL` rejects a URL it cannot open, such as an in-app key ("home"), and
 * the library swallows that. react-native-web would open it in a new tab instead: reject it here.
 */
export const Linking = {
  ...Web.Linking,
  openURL: (url: string): Promise<void> =>
    /^[a-z][a-z\d+.-]*:/i.test(url) ? Web.Linking.openURL(url) : Promise.reject(new Error(`Cannot open ${url}`)),
};

/**
 * react-native-svg declares its native views at import time; on the web it renders its own DOM
 * shapes instead, so these never mount. The dev server's dependency scan still needs the name.
 */
export const codegenNativeComponent = (name: string) => () => {
  throw new Error(`Native component ${name} is not available in react-native-web`);
};

/** react-native-svg reaches for its TurboModules only on Android press handling. */
export const TurboModuleRegistry = {
  get: () => null,
  getEnforcing: (name: string) => {
    throw new Error(`TurboModule ${name} is not available in react-native-web`);
  },
};
