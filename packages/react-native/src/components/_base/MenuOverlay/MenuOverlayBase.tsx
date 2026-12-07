import { MENU_CLOSE_LABEL, OVERLAY_MOTION, useOverlay } from "@bauhaus/core";
import type { MenuLink, MenuOverlayOwnProps, MenuOverlayRecipe } from "@bauhaus/core";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import { AccessibilityInfo, findNodeHandle, Pressable, ScrollView, View, type GestureResponderEvent } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { Ground } from "../../../lib/ground";
import { toStyle, type SlotState } from "../../../adapter/to-style";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";
import { NativeOverlay } from "../Overlay";

export type MenuOverlayBaseProps = MenuOverlayOwnProps &
  NativeViewExtras & {
    recipe: MenuOverlayRecipe;
    look: keyof typeof OVERLAY_MOTION;
    /** The trigger `Pressable`. */
    ref?: ViewRef;
  };

const rest: SlotState = { pressed: false, reducedMotion: false };

/** A pressable styled from one recipe slot; pressed shows the web hover. */
function SlotPressable({ slot, label, role, selected, onPress, testID, children }: {
  slot: MenuOverlayRecipe["trigger"];
  label: string;
  role: "button" | "link";
  selected?: boolean;
  onPress?: (e: GestureResponderEvent) => void;
  testID?: string;
  children: string;
}) {
  const [pressed, setPressed] = useState(false);
  const s = toStyle(slot, { pressed, reducedMotion: false, current: selected });
  return (
    <Pressable
      testID={testID}
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityState={role === "link" ? { selected: selected === true } : undefined}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={s.container}
    >
      {labelChildren(children, s.label)}
    </Pressable>
  );
}

function LinkRow({ recipe, link, close, testID }: { recipe: MenuOverlayRecipe; link: MenuLink; close: () => void; testID?: string }) {
  const press = useLinkPress({ href: link.href, onPress: close });
  return (
    <View style={toStyle(recipe.item, rest).container}>
      <SlotPressable testID={testID} slot={recipe.link} label={link.label} role="link" selected={link.current === true} onPress={press}>
        {link.label}
      </SlotPressable>
    </View>
  );
}

/**
 * Internal: a full-screen menu on the shared native overlay. The trigger is a `button`, links are `link` pressables
 * whose press opens the href and closes the menu. Android back and "Close menu" close it. `ref` is the trigger.
 */
export function MenuOverlayBase({ recipe, look, triggerLabel, title, links, secondary, isOpen, defaultOpen, onOpenChange, style, testID, ref }: MenuOverlayBaseProps) {
  const overlay = useOverlay({ isOpen, defaultOpen, onOpenChange });
  const reducedMotion = useReducedMotion();
  const triggerRef = useRef<ComponentRef<typeof View>>(null);
  const wasOpen = useRef(overlay.isOpen);
  useEffect(() => {
    if (wasOpen.current && !overlay.isOpen) {
      const node = findNodeHandle(triggerRef.current);
      if (node != null) AccessibilityInfo.setAccessibilityFocus(node);
    }
    wasOpen.current = overlay.isOpen;
  }, [overlay.isOpen]);

  const id = (part: string) => (testID ? `${testID}-${part}` : undefined);
  const sheet = toStyle(recipe.overlay, rest);
  const panel = toStyle(recipe.panel, rest);
  const list = toStyle(recipe.list, rest);
  const secondaryStyle = toStyle(recipe.secondary, rest);
  return (
    <>
      <View ref={(node) => { triggerRef.current = node; if (typeof ref === "function") ref(node); else if (ref) (ref as { current: ComponentRef<typeof View> | null }).current = node; }} collapsable={false} style={[{ alignSelf: "flex-start" }, style]}>
        <SlotPressable testID={id("trigger")} slot={recipe.trigger} label={triggerLabel} role="button" onPress={overlay.open}>
          {triggerLabel}
        </SlotPressable>
      </View>
      <NativeOverlay
        fullScreen
        testID={testID}
        isOpen={overlay.isOpen}
        onRequestClose={overlay.close}
        motion={OVERLAY_MOTION[look]}
        reducedMotion={reducedMotion}
        accessibilityLabel={title}
      >
        <View style={[sheet.container, { flex: 1 }]}>
          <ScrollView contentContainerStyle={panel.container}>
            <SlotPressable testID={id("close")} slot={recipe.close} label={MENU_CLOSE_LABEL} role="button" onPress={overlay.close}>
              {MENU_CLOSE_LABEL}
            </SlotPressable>
            <View style={list.container}>
              {links.map((link) => (
                <LinkRow key={link.href} testID={id(`link-${link.href}`)} recipe={recipe} link={link} close={overlay.close} />
              ))}
            </View>
            {secondary !== undefined ? (
              <View style={secondaryStyle.container}>
                <Ground color={panel.label.color}>{labelChildren(secondary, [{ color: panel.label.color }, secondaryStyle.label])}</Ground>
              </View>
            ) : null}
          </ScrollView>
        </View>
      </NativeOverlay>
    </>
  );
}
