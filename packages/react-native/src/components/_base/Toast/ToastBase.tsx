import { getQueue, OVERLAY_MOTION, toast, TOAST_CLOSE_GLYPH, TOAST_CLOSE_LABEL, TOAST_REGION_LABEL } from "@bauhaus/core";
import type { ToastContentValue, ToastPlacement, ToastRecipe, ToastRegionOwnProps } from "@bauhaus/core";
import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Pressable, Text, View, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";
import { useToastQueue, type QueuedToast, type ToastState } from "react-stately/useToastState";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";

/** Native-only props of the toast regions. */
export type ToastNativeExtras = {
  /** Distance in px to keep from the screen edges, typically the safe-area insets of the notch and home indicator. */
  insets?: {
    /**
     * Space above toasts placed at the top.
     * @default 0
     */
    top?: number;
    /**
     * Space below toasts placed at the bottom.
     * @default 0
     */
    bottom?: number;
  };
  /** The region `View` that holds the toasts. */
  ref?: ViewRef;
};

export type ToastBaseProps = ToastRegionOwnProps &
  NativeViewExtras &
  ToastNativeExtras & {
    /** The recipe for one toast: Playful reads its `color`, Soft its `tone`. */
    recipeFor: (content: ToastContentValue) => ToastRecipe;
    look: keyof typeof OVERLAY_MOTION;
  };

const rest = { pressed: false, reducedMotion: false };

const placementStyle = (placement: ToastPlacement, insets: { top: number; bottom: number }): ViewStyle => {
  const base: ViewStyle = { position: "absolute", padding: 16 };
  switch (placement) {
    case "bottom-end":
      return { ...base, bottom: insets.bottom, end: 0, alignItems: "flex-end" };
    case "bottom":
      return { ...base, bottom: insets.bottom, left: 0, right: 0, alignItems: "center" };
    case "top-end":
      return { ...base, top: insets.top, end: 0, alignItems: "flex-end" };
    case "top":
      return { ...base, top: insets.top, left: 0, right: 0, alignItems: "center" };
  }
};

type ItemProps = {
  item: QueuedToast<ToastContentValue>;
  state: ToastState<ToastContentValue>;
  recipe: ToastRecipe;
  look: keyof typeof OVERLAY_MOTION;
  hold: () => void;
  release: () => void;
  testID?: string;
  index: number;
};

function ToastItem({ item, state, recipe, look, hold: holdRegion, release: releaseRegion, testID, index }: ItemProps) {
  // A tap can unmount the toast before RN delivers its delayed pressOut, so an item releases its own hold on unmount.
  const held = useRef(false);
  const hold = () => {
    if (held.current) return;
    held.current = true;
    holdRegion();
  };
  const release = () => {
    if (!held.current) return;
    held.current = false;
    releaseRegion();
  };
  const releaseOnUnmount = useRef(release);
  releaseOnUnmount.current = release;
  useEffect(() => () => releaseOnUnmount.current(), []);
  const reducedMotion = useReducedMotion();
  const motion = OVERLAY_MOTION[look];
  const { timer, timeout } = item;
  // As react-aria's `useToast`: the timer starts when the toast mounts and pauses when it unmounts.
  useEffect(() => {
    if (timer == null || timeout == null) return;
    timer.reset(timeout);
    return () => timer.pause();
  }, [timer, timeout]);

  const progress = useSharedValue(reducedMotion ? 1 : 0);
  useEffect(() => {
    progress.value = withTiming(1, { duration: reducedMotion ? 0 : motion.durationMs });
  }, [progress, reducedMotion, motion.durationMs]);
  const enter = useAnimatedStyle(() => ({ opacity: progress.value, transform: [{ translateY: (1 - progress.value) * motion.fromY }] }));

  const content = item.content;
  const frame = toStyle(recipe.toast, rest);
  const body = toStyle(recipe.content, rest);
  const title = toStyle(recipe.title, rest);
  const description = toStyle(recipe.description, rest);
  const action = toStyle(recipe.action, rest);
  const close = toStyle(recipe.close, rest);
  const controls = toStyle(recipe.controls, rest);
  const marker = toStyle(recipe.marker, rest);
  const color = { color: frame.label.color };
  const id = (part: string) => (testID ? `${testID}-${part}-${index}` : undefined);
  return (
    <Animated.View style={enter}>
      <Pressable testID={id("toast")} accessible={false} accessibilityLiveRegion="polite" onPressIn={hold} onPressOut={release}>
        {frame.shadow ? <View pointerEvents="none" {...HIDDEN} style={frame.shadow} /> : null}
        <View testID={id("frame")} style={frame.container}>
          {recipe.marker.box.bg ? <View testID={id("marker")} {...HIDDEN} style={marker.container} /> : null}
          <View style={body.container}>
            <Text style={[color, title.label]}>{content.title}</Text>
            {content.description !== undefined ? <Text style={[color, description.label]}>{content.description}</Text> : null}
          </View>
          {content.action || content.dismissible !== false ? (
            <View testID={id("controls")} style={controls.container}>
              {content.action ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={content.action.label}
                  onPressIn={hold}
                  onPressOut={release}
                  onPress={() => {
                    try {
                      content.action?.onAction();
                    } finally {
                      state.close(item.key);
                    }
                  }}
                >
                  <Text style={[color, action.label]}>{content.action.label}</Text>
                </Pressable>
              ) : null}
              {content.dismissible !== false ? (
                <Pressable accessibilityRole="button" accessibilityLabel={TOAST_CLOSE_LABEL} onPressIn={hold} onPressOut={release} onPress={() => state.close(item.key)}>
                  <Text {...HIDDEN} style={[color, close.label]}>
                    {TOAST_CLOSE_GLYPH}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}
        </View>
      </Pressable>
    </Animated.View>
  );
}

/**
 * Internal: a toast region. It renders nothing while the queue is empty and is an absolutely positioned layer the app
 * mounts at its root (`insets` places it clear of the notch and home indicator). Timers pause while a finger is held
 * on a toast and while a screen reader is on (WCAG 2.2.1); a new toast is announced. `ref` is the region.
 */
export function ToastBase({ recipeFor, look, queue = toast, placement = "bottom-end", "aria-label": label = TOAST_REGION_LABEL, insets, style, testID, ref }: ToastBaseProps) {
  // core's react-stately and this package's are separate installs of one version, so their class types differ.
  const state = useToastQueue(getQueue(queue) as unknown as Parameters<typeof useToastQueue<ToastContentValue>>[0]);
  const [screenReader, setScreenReader] = useState(false);
  const [holds, setHolds] = useState(0);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isScreenReaderEnabled().then((on) => live && setScreenReader(on));
    const sub = AccessibilityInfo.addEventListener("screenReaderChanged", setScreenReader);
    return () => {
      live = false;
      sub.remove();
    };
  }, []);

  const paused = screenReader || holds > 0;
  const wasPaused = useRef(false);
  const { visibleToasts } = state;
  // Child effects (a toast resetting its timer on mount) run first, so a toast that appears while paused is paused here.
  useEffect(() => {
    if (paused) state.pauseAll();
    else if (wasPaused.current) state.resumeAll();
    wasPaused.current = paused;
  }, [paused, visibleToasts]);

  const announced = useRef(new Set<string>());
  useEffect(() => {
    for (const t of visibleToasts) {
      if (announced.current.has(t.key)) continue;
      announced.current.add(t.key);
      AccessibilityInfo.announceForAccessibility(t.content.description === undefined ? t.content.title : `${t.content.title}. ${t.content.description}`);
    }
  }, [visibleToasts]);

  if (visibleToasts.length === 0) return null;
  const hold = () => setHolds((n) => n + 1);
  const release = () => setHolds((n) => Math.max(0, n - 1));
  return (
    <View ref={ref} testID={testID} pointerEvents="box-none" accessibilityLabel={label} style={[placementStyle(placement, { top: insets?.top ?? 0, bottom: insets?.bottom ?? 0 }), style]}>
      <View style={{ gap: 12 }}>
        {visibleToasts.map((item, index) => (
          <ToastItem key={item.key} item={item} state={state} recipe={recipeFor(item.content)} look={look} hold={hold} release={release} testID={testID} index={index} />
        ))}
      </View>
    </View>
  );
}
