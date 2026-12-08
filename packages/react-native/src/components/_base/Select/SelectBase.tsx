import { fieldHint, SELECT_CHEVRON, SELECT_EMPTY_TEXT, SELECT_MAX_ROWS, SELECT_PLACEHOLDER, useSelectField } from "@bauhaus/core";
import type { SelectItem, SelectOwnProps, SelectRecipe, SlotRecipe } from "@bauhaus/core";
import { text } from "@bauhaus/tokens";
import { useRef, useState, type ComponentRef } from "react";
import { Modal, Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { placePopover, type Anchor } from "../../../lib/popover-position";
import { FieldDescription, FieldError, FieldLabel } from "../Field";

export type SelectBaseProps = SelectOwnProps & NativeViewExtras & { recipe: SelectRecipe };

/** Gap between the trigger and its list, as on web. */
const GAP = 8;

/**
 * Internal: a select. The trigger is a `combobox` that opens a transparent `Modal` holding a list of `menuitem`
 * options anchored under it (flipped above when there is no room). RN has no `aria-describedby`, so the description
 * and error go into the trigger's `accessibilityHint`. `name` and `validationBehavior` are accepted and ignored.
 * A required select turns invalid when its list closes without a choice.
 */
export function SelectBase({ recipe, testID, style: extra, ...p }: SelectBaseProps) {
  const f = useSelectField(p);
  const { state, selectedItem, isPlaceholder } = f;
  const isDisabled = p.isDisabled ?? false;
  const triggerRef = useRef<ComponentRef<typeof Pressable>>(null);
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const { height: windowHeight } = useWindowDimensions();
  const base = { pressed: false, reducedMotion: false, invalid: f.isInvalid, disabled: isDisabled, open: state.isOpen };
  const style = (slot: SlotRecipe, more: { selected?: boolean; disabled?: boolean; placeholder?: boolean } = {}) => toStyle(slot, { ...base, ...more });
  const error = f.isInvalid ? f.errorText(p.errorMessage) : undefined;
  const name = typeof p.label === "string" || typeof p.label === "number" ? `${p.label}${p.isRequired ? " (required)" : ""}` : undefined;
  const id = (part: string, key?: string) => (testID ? `${testID}-${part}${key === undefined ? "" : `-${key}`}` : undefined);
  const placeholder = p.placeholder ?? SELECT_PLACEHOLDER;
  const triggerStyle = style(recipe.trigger);
  const valueStyle = style(recipe.value, { placeholder: isPlaceholder });
  const rowStyle = style(recipe.option);
  const popover = style(recipe.popover);

  const rowHeight = (rowStyle.label.lineHeight ?? text.sm.line) + (typeof rowStyle.container.paddingVertical === "number" ? rowStyle.container.paddingVertical * 2 : 0);
  const rows = Math.max(1, Math.min(p.items.length, SELECT_MAX_ROWS));
  const chrome = (typeof popover.container.padding === "number" ? popover.container.padding * 2 : 0) + (popover.container.borderWidth ?? 0) * 2;
  const open = () => {
    if (isDisabled) return;
    setAnchor(null);
    state.open();
    triggerRef.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
  };
  const optionView = (item: SelectItem) => {
    const selected = selectedItem?.id === item.id;
    const disabled = item.isDisabled === true;
    const s = style(recipe.option, { selected, disabled });
    return (
      <Pressable
        key={item.id}
        testID={id("option", item.id)}
        accessibilityRole="menuitem"
        accessibilityLabel={item.label}
        accessibilityState={{ selected, disabled }}
        disabled={disabled}
        onPress={() => {
          if (!disabled) f.select(item.id);
        }}
        style={s.container}
      >
        <Text testID={id("option", `${item.id}-label`)} style={s.label}>
          {item.label}
        </Text>
        {selected ? (
          <Text {...HIDDEN} style={[s.label, style(recipe.check).container]}>
            ✓
          </Text>
        ) : null}
      </Pressable>
    );
  };
  return (
    <View testID={id("root")} style={[style(recipe.root).container, extra]}>
      <FieldLabel styles={{ label: style(recipe.label), required: style(recipe.required) }} hideLabel={p.hideLabel} isRequired={p.isRequired}>
        {p.label}
      </FieldLabel>
      <View style={style(recipe.control).container}>
        {recipe.bar && f.isInvalid ? <View testID={id("bar")} {...HIDDEN} style={style(recipe.bar).container} /> : null}
        <Pressable
          ref={triggerRef}
          testID={testID}
          accessibilityRole="combobox"
          accessibilityLabel={name}
          accessibilityHint={fieldHint({ description: p.description, error, isInvalid: f.isInvalid })}
          accessibilityState={{ expanded: state.isOpen, disabled: isDisabled }}
          accessibilityValue={{ text: selectedItem?.label ?? placeholder }}
          disabled={isDisabled}
          onPress={open}
          style={triggerStyle.container}
        >
          {/* Text colour does not inherit across Views, so the value and chevron take the trigger's text style. */}
          <Text testID={id("value")} style={[triggerStyle.label, valueStyle.label]}>
            {selectedItem?.label ?? placeholder}
          </Text>
          <Text {...HIDDEN} style={[triggerStyle.label, style(recipe.chevron).container]}>
            {SELECT_CHEVRON}
          </Text>
        </Pressable>
      </View>
      <FieldDescription styles={style(recipe.description)}>{p.description}</FieldDescription>
      {f.isInvalid ? (
        <FieldError styles={{ error: style(recipe.error), errorMarker: style(recipe.errorMarker) }} marker={recipe.errorMarker.box.bg !== undefined}>
          {error}
        </FieldError>
      ) : null}
      {/* statusBarTranslucent keeps window coordinates from `measureInWindow` aligned with the modal on Android. */}
      <Modal testID={id("modal")} transparent animationType="none" statusBarTranslucent visible={state.isOpen} onRequestClose={state.close}>
        <Pressable testID={id("backdrop")} accessibilityLabel="Close" accessibilityRole="button" onPress={state.close} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0 }} />
        <View
          testID={id("popover")}
          style={[popover.container, placePopover({ anchor, windowHeight, listHeight: rows * rowHeight + chrome, gap: GAP })]}
        >
          {popover.shadow ? <View testID={id("popover-shadow")} {...HIDDEN} pointerEvents="none" style={popover.shadow} /> : null}
          <ScrollView testID={id("list")} style={{ maxHeight: SELECT_MAX_ROWS * rowHeight }}>
            {p.items.length === 0 ? (
              <View testID={id("empty")} style={style(recipe.empty).container}>
                <Text style={style(recipe.empty).label}>{SELECT_EMPTY_TEXT}</Text>
              </View>
            ) : (
              p.items.map(optionView)
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
