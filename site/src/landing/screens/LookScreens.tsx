import { useLook } from "../../look/LookContext";
import { useMix } from "../../look/MixContext";
import { ScreenFrame } from "./ScreenFrame";
import { SCREENS } from "./screens";

/**
 * Three believable screens, always in the same order. A single look wears all three; Mix gives each
 * screen its own look from a random permutation picked once per page load (see MixProvider).
 * Soft screens are rounded containers, so no row mixes corner styles.
 */
export function LookScreens() {
  const { look } = useLook();
  const mix = useMix();
  return (
    <div
      data-testid="look-screens"
      // The soft mosaic already ends in a gutter: single Soft must not stack a second one on top.
      className={`flex flex-col bg-bh-paper-white ${look === "soft" ? "[&>:first-child]:mt-0" : ""}`}
    >
      {SCREENS.map(({ name, views }, index) => {
        const screenLook = look === "mix" ? mix[index]! : look;
        const View = views[screenLook];
        return (
          <ScreenFrame key={name} name={name} look={screenLook}>
            <View />
          </ScreenFrame>
        );
      })}
    </div>
  );
}
