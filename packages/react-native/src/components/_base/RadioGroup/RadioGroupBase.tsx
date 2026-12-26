import { fieldHint, useRadioGroup } from "@bauhaus/core";
import type { RadioGroupOwnProps, RadioGroupRecipe, RadioOption } from "@bauhaus/core";
import { Platform, Pressable, Text, View } from "react-native";
import { useGroundText } from "../../../lib/ground";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { FieldDescription, FieldError, FieldLabel } from "../Field";

export type RadioGroupBaseProps = RadioGroupOwnProps & NativeViewExtras & { recipe: RadioGroupRecipe };

/**
 * Internal: a radio group. The root carries the `radiogroup` role and, because RN has no `aria-describedby`,
 * the description and error go into its `accessibilityHint` on Android; on iOS, where the group is not an accessibility element, every option carries the hint instead. Each option is a `Pressable` with the `radio` role;
 * its circle and dot are hidden from screen readers. `name` and `validationBehavior` are accepted and ignored.
 * A group has no blur on native, so a required group with no choice turns invalid only when the app sets `isInvalid`.
 */
export function RadioGroupBase({ recipe, testID, style: extra, ...p }: RadioGroupBaseProps) {
  const g = useRadioGroup(p);
  const ground = useGroundText();
  const base = { pressed: false, reducedMotion: false, invalid: g.isInvalid, disabled: g.isDisabled };
  const style = (slot: RadioGroupRecipe[keyof RadioGroupRecipe], more: { horizontal?: boolean; checked?: boolean; disabled?: boolean } = {}) => toStyle(slot, { ...base, ...more });
  const error = g.isInvalid ? g.errorText(p.errorMessage) : undefined;
  const name = typeof p.label === "string" || typeof p.label === "number" ? `${p.label}${p.isRequired ? " (required)" : ""}` : undefined;
  const hint = fieldHint({ description: p.description, error, isInvalid: g.isInvalid });
  const ios = Platform.OS === "ios";
  const id = (part: string, v?: string) => (testID ? `${testID}-${part}${v === undefined ? "" : `-${v}`}` : undefined);
  const option = (o: RadioOption) => {
    const checked = g.value === o.value;
    const disabled = g.isDisabled || o.isDisabled === true;
    const circle = style(recipe.circle, { checked, disabled });
    return (
      <Pressable
        key={o.value}
        testID={id("option", o.value)}
        accessibilityRole="radio"
        accessibilityState={{ checked, disabled }}
        // iOS does not group, so VoiceOver never reaches the group hint: each radio carries it instead.
        accessibilityHint={ios ? hint : undefined}
        disabled={disabled}
        onPress={() => {
          if (!disabled) g.select(o.value);
        }}
        style={style(recipe.radio, { checked, disabled }).container}
      >
        <View testID={id("circle", o.value)} {...HIDDEN} style={circle.container}>
          {/* Text colour does not inherit across Views, so the dot takes the colour the selected circle sets. */}
          {checked ? <View testID={id("dot", o.value)} style={[style(recipe.dot).container, { backgroundColor: circle.label.color }]} /> : null}
        </View>
        <Text style={[ground, style(recipe.optionLabel).label, { flexShrink: 1 }]}>{o.label}</Text>
      </Pressable>
    );
  };
  return (
    <View
      testID={id("root")}
      // RN iOS has no radiogroup trait, and an accessible view hides its children from VoiceOver, so only Android groups.
      accessible={Platform.OS === "android"}
      accessibilityRole="radiogroup"
      accessibilityLabel={name}
      accessibilityHint={ios ? undefined : hint}
      style={[style(recipe.root).container, extra]}
    >
      <FieldLabel styles={{ label: style(recipe.label), required: style(recipe.required) }} hideLabel={p.hideLabel} isRequired={p.isRequired}>
        {p.label}
      </FieldLabel>
      <View testID={id("options")} style={style(recipe.options, { horizontal: g.orientation === "horizontal" }).container}>
        {p.options.map(option)}
      </View>
      <FieldDescription styles={style(recipe.description)}>{p.description}</FieldDescription>
      {g.isInvalid ? (
        <FieldError styles={{ error: style(recipe.error), errorMarker: style(recipe.errorMarker) }} marker={recipe.errorMarker.box.bg !== undefined}>
          {error}
        </FieldError>
      ) : null}
    </View>
  );
}
