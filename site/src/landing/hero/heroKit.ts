import { createElement, type ComponentType, type ReactNode, type Ref } from "react";
import {
  ButtonPlayful,
  ButtonSoft,
  ButtonSwiss,
  CardPlayful,
  CardSoft,
  CardSwiss,
  LineChartPlayful,
  LineChartSoft,
  LineChartSwiss,
  ToastRegionPlayful,
  ToastRegionSoft,
  ToastRegionSwiss,
  type ChartSeries,
  type LineChartPlayfulProps,
  type ToastQueueHandle,
} from "bauhaus-react";
import type { Look, SingleLook } from "../../look/LookContext";

export type HeroKit = {
  Card: ComponentType<{ header?: ReactNode; children?: ReactNode; className?: string }>;
  ToastRegion: ComponentType<{
    queue?: ToastQueueHandle;
    placement?: "bottom-end" | "bottom" | "top-end" | "top";
    className?: string;
    ref?: Ref<HTMLDivElement>;
  }>;
  Button: ComponentType<{ children: ReactNode; onClick?: () => void; "aria-label"?: string }>;
  Chart: ComponentType<{
    title: string;
    series: ChartSeries[];
    height?: number;
    formatValue?: (n: number) => string;
    className?: string;
  }>;
};

// Playful lines sit on an ink casing: yellow dashes stand out against it where the default blue nearly merges.
const PlayfulChart: HeroKit["Chart"] = (props) =>
  createElement(LineChartPlayful, { ...(props as LineChartPlayfulProps), tones: ["red", "yellow"] });

/** Mix shows the Playful kit: sharp corners, so the hero row never mixes corner styles. */
export function heroLook(look: Look): SingleLook {
  return look === "mix" ? "playful" : look;
}

export const HERO_KIT: Record<SingleLook, HeroKit> = {
  playful: {
    Card: CardPlayful,
    ToastRegion: ToastRegionPlayful,
    Button: ButtonPlayful as HeroKit["Button"],
    Chart: PlayfulChart,
  },
  swiss: {
    Card: CardSwiss,
    ToastRegion: ToastRegionSwiss,
    Button: ButtonSwiss as HeroKit["Button"],
    Chart: LineChartSwiss as HeroKit["Chart"],
  },
  soft: {
    Card: CardSoft,
    ToastRegion: ToastRegionSoft,
    Button: ButtonSoft as HeroKit["Button"],
    Chart: LineChartSoft as HeroKit["Chart"],
  },
};
