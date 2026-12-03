import { GRAIN, PATTERN_TILES, grainDots, type PatternKind } from "@bauhaus/core";
import { Circle, Defs, G, Pattern as SvgPattern, Rect } from "react-native-svg";

const GRAIN_DOTS = grainDots(GRAIN.seed, GRAIN.tile, GRAIN.count);

/**
 * The `<Defs>` for one pattern: a tile of `kind` in `color`, `scale` times its size. Use `scale` to keep the
 * tile the same size on screen inside a scaled viewBox. Reference it with `fill="url(#id)"`.
 */
export function PatternFill({ id, kind, color, scale = 1, testID }: { id: string; kind: PatternKind; color: string; scale?: number; testID?: string }) {
  const size = kind === "grain" ? GRAIN.tile : PATTERN_TILES[kind].size;
  const t = (part: string, i?: number) => (testID ? `${testID}-${part}${i === undefined ? "" : `-${i}`}` : undefined);
  return (
    <Defs>
      <SvgPattern id={id} patternUnits="userSpaceOnUse" width={size * scale} height={size * scale}>
        <G transform={`scale(${scale})`}>
          {kind === "grain"
            ? GRAIN_DOTS.map((d, i) => <Rect key={i} testID={t("mark", i)} x={d.x} y={d.y} width={d.size} height={d.size} fill={color} fillOpacity={d.opacity} />)
            : PATTERN_TILES[kind].draw.map((m, i) =>
                m.kind === "rect" ? (
                  <Rect key={i} testID={t("mark", i)} x={m.x} y={m.y} width={m.w} height={m.h} fill={color} />
                ) : (
                  <Circle key={i} testID={t("mark", i)} cx={m.x} cy={m.y} r={m.r} fill={color} />
                ),
              )}
        </G>
      </SvgPattern>
    </Defs>
  );
}
