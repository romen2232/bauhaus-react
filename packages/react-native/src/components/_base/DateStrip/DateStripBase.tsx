import { useDateStrip } from "@bauhaus/core";
import type { DateStripOwnProps, DateStripRecipe, StripDay } from "@bauhaus/core";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";

export type DateStripBaseProps = DateStripOwnProps & NativeViewExtras & NativeRefExtras & { recipe: DateStripRecipe };

type DayTileProps = { recipe: DateStripRecipe; day: StripDay; checked: boolean; onPress: () => void; testID?: string };

function DayTile({ recipe, day, checked, onPress, testID }: DayTileProps) {
  const [pressed, setPressed] = useState(false);
  const state = { pressed: pressed && !day.isDisabled, reducedMotion: false, selected: checked, disabled: day.isDisabled };
  const tile = toStyle(recipe.day, state);
  // The weekday and number slots set no colour: they take the tile's, which follows its selected state.
  const color = { color: tile.label.color };
  return (
    <Pressable
      testID={testID}
      accessibilityRole="radio"
      accessibilityLabel={day.fullLabel}
      accessibilityState={{ checked, disabled: day.isDisabled }}
      disabled={day.isDisabled}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={tile.container}
    >
      <Text {...HIDDEN} style={[color, toStyle(recipe.weekday, state).label]}>
        {day.weekday}
      </Text>
      <Text {...HIDDEN} style={[color, toStyle(recipe.number, state).label]}>
        {day.day}
      </Text>
    </Pressable>
  );
}

/**
 * Internal: a single-select strip of consecutive days. A horizontal `ScrollView` holds a `radiogroup` of day tiles,
 * each a `radio` named by its full date. Arrow-key navigation is web-only. `ref` is the scroll view.
 */
export function DateStripBase({ recipe, style, testID, ref, ...own }: DateStripBaseProps) {
  const { days, value, select } = useDateStrip(own);
  const root = toStyle(recipe.root, { pressed: false, reducedMotion: false });
  return (
    <ScrollView ref={ref as never} testID={testID} horizontal showsHorizontalScrollIndicator={false} style={style}>
      <View accessibilityRole="radiogroup" accessibilityLabel={own.label} style={root.container}>
        {days.map((day) => (
          <DayTile
            key={day.iso}
            testID={testID ? `${testID}-day-${day.iso}` : undefined}
            recipe={recipe}
            day={day}
            checked={day.iso === value}
            onPress={() => {
              if (!day.isDisabled) select(day.iso);
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
}
