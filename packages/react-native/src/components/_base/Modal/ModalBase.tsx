import { MODAL_MAX_W, OVERLAY_MOTION, renderSlot, scrimCloses, useOverlay } from "@bauhaus/core";
import type { ModalOwnProps, ModalRecipe, ModalRenderApi } from "@bauhaus/core";
import { cloneElement, useEffect, useRef, type ComponentRef, type ReactElement } from "react";
import { AccessibilityInfo, findNodeHandle, ScrollView, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { Ground } from "../../../lib/ground";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { NativeOverlay } from "../Overlay";

/** Native-only props of the modals. */
export type ModalNativeExtras = {
  /** Extra layout style of the animated panel, merged after the max width set by `size`. */
  panelStyle?: StyleProp<ViewStyle>;
  /** The dialog panel's visual container. */
  ref?: ViewRef;
};

export type ModalBaseProps = ModalOwnProps &
  NativeViewExtras &
  ModalNativeExtras & {
    recipe: ModalRecipe;
    look: keyof typeof OVERLAY_MOTION;
  };

const rest = { pressed: false, reducedMotion: false };

/** A trigger is inert when it carries `isDisabled` or `disabled`. */
const isTriggerDisabled = (trigger: ReactElement): boolean => {
  const p = trigger.props as { isDisabled?: boolean; disabled?: boolean };
  return Boolean(p.isDisabled) || Boolean(p.disabled);
};

/**
 * Internal: a modal dialog on the shared native overlay. Android back always closes it (as Escape does on web);
 * a scrim press closes it only when `scrimCloses(role, isDismissable)`. The title is a `header` and names the panel.
 * `aria-describedby` is accepted with no effect. After closing, the screen reader is asked to focus the trigger again.
 * `style` goes to the panel's visual container.
 */
export function ModalBase({
  recipe,
  look,
  trigger,
  isOpen,
  defaultOpen,
  onOpenChange,
  isDismissable = true,
  role = "dialog",
  title,
  children,
  footer,
  size = "md",
  style,
  panelStyle,
  testID,
  ref,
}: ModalBaseProps) {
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

  const api: ModalRenderApi = { close: overlay.close };
  const frame = toStyle({ ...recipe.panel, box: { ...recipe.panel.box, maxW: MODAL_MAX_W[size] } }, rest);
  const { maxWidth, ...frameBox } = frame.container;
  const scrim = toStyle(recipe.scrim, rest);
  const header = toStyle(recipe.header, rest);
  const titleStyle = toStyle(recipe.title, rest);
  const body = toStyle(recipe.body, rest);
  const footerStyle = toStyle(recipe.footer, rest);
  // The title, body and footer slots set no colour: they take the panel's.
  const color = { color: frame.label.color };
  const id = (part: string) => (testID ? `${testID}-${part}` : undefined);
  return (
    <>
      {trigger ? (
        <View ref={triggerRef} collapsable={false} style={{ alignSelf: "flex-start" }}>
          {cloneElement(trigger as ReactElement<{ onPress?: (e: unknown) => void }>, {
            onPress: (e: unknown) => {
              (trigger.props as { onPress?: (e: unknown) => void }).onPress?.(e);
              if (!isTriggerDisabled(trigger)) overlay.open();
            },
          })}
        </View>
      ) : null}
      <NativeOverlay
        testID={testID}
        isOpen={overlay.isOpen}
        onRequestClose={overlay.close}
        onScrimPress={scrimCloses(role, isDismissable) ? overlay.close : undefined}
        motion={OVERLAY_MOTION[look]}
        reducedMotion={reducedMotion}
        scrimStyle={scrim.container}
        panelStyle={[{ maxWidth }, panelStyle]}
        accessibilityLabel={title}
      >
        {frame.shadow ? <View pointerEvents="none" {...HIDDEN} style={frame.shadow} /> : null}
        <View ref={ref} testID={id("frame")} style={[frameBox, style]}>
          <Ground color={frame.label.color}>
            <View style={header.container}>
              <Text accessibilityRole="header" style={[color, titleStyle.label]}>
                {title}
              </Text>
            </View>
            <ScrollView style={{ flexGrow: 0 }} contentContainerStyle={body.container}>
              {labelChildren(renderSlot(children, api), [color, body.label])}
            </ScrollView>
            {footer !== undefined ? <View style={footerStyle.container}>{labelChildren(renderSlot(footer, api), [color, body.label])}</View> : null}
          </Ground>
        </View>
      </NativeOverlay>
    </>
  );
}
