import pkg from "../package.json" with { type: "json" };

/** The package version, read from package.json at build time. */
export const VERSION: string = pkg.version;

// Utilities and tokens
export { cn } from "./lib/cn.js";
export {
  FILL_CLASSES,
  BG_CLASSES,
  TEXT_ON,
  HEX,
  type FillColor,
  SOFT_TONE_CLASSES,
  SOFT_TONE_TEXT_ON,
  SOFT_HEX,
  SOFT_HOVER_CLASSES,
  type SoftTone,
  SWISS_HEX,
} from "./lib/palette.js";

// Look-agnostic primitives
export * from "./components/primitives/Container/index.js";
export * from "./components/primitives/Grid/index.js";
export * from "./components/primitives/DisplayHeading/index.js";
export * from "./components/primitives/HighlightText/index.js";
export * from "./components/primitives/ArrowLink/index.js";
export * from "./components/primitives/IndexCounter/index.js";
export * from "./components/primitives/SectionLabel/index.js";
export * from "./components/primitives/BigNumber/index.js";
export * from "./components/primitives/NumberStepper/index.js";
export * from "./components/primitives/StatColumns/index.js";
export * from "./components/primitives/ProgressRule/index.js";
export * from "./components/primitives/RuledList/index.js";
export * from "./components/primitives/Timeline/index.js";
export * from "./components/primitives/Stepper/index.js";
export * from "./components/primitives/Avatar/index.js";
export * from "./components/primitives/MediaBlock/index.js";
export * from "./components/primitives/QuoteBlock/index.js";
export * from "./components/primitives/Wordmark/index.js";

// Playful look
export * from "./components/playful/ButtonPlayful/index.js";
export * from "./components/playful/IconButtonPlayful/index.js";
export * from "./components/playful/TagPlayful/index.js";
export * from "./components/playful/ProjectCardPlayful/index.js";
export * from "./components/playful/TopBarPlayful/index.js";
export * from "./components/playful/FooterPlayful/index.js";
export * from "./components/playful/TextLinkPlayful/index.js";
export * from "./components/playful/ChipPlayful/index.js";
export * from "./components/playful/CardPlayful/index.js";
export * from "./components/playful/StackCardPlayful/index.js";
export * from "./components/playful/BottomNavPlayful/index.js";
export * from "./components/playful/MenuOverlayPlayful/index.js";
export * from "./components/playful/CarouselPlayful/index.js";
export * from "./components/playful/TabsPlayful/index.js";
export * from "./components/playful/DateStripPlayful/index.js";
export * from "./components/playful/AudioPlayerPlayful/index.js";
export * from "./components/playful/TextFieldPlayful/index.js";
export * from "./components/playful/TextAreaPlayful/index.js";
export * from "./components/playful/CheckboxPlayful/index.js";
export * from "./components/playful/SwitchPlayful/index.js";
export * from "./components/playful/RadioGroupPlayful/index.js";
export * from "./components/playful/SelectPlayful/index.js";
export * from "./components/playful/TablePlayful/index.js";
export * from "./components/playful/BarChartPlayful/index.js";
export * from "./components/playful/LineChartPlayful/index.js";
export * from "./components/playful/DonutChartPlayful/index.js";
export * from "./components/playful/SparklinePlayful/index.js";

// Soft look
export * from "./components/soft/ButtonSoft/index.js";
export * from "./components/soft/IconButtonSoft/index.js";
export * from "./components/soft/TextLinkSoft/index.js";
export * from "./components/soft/TagSoft/index.js";
export * from "./components/soft/ChipSoft/index.js";
export * from "./components/soft/CardSoft/index.js";
export * from "./components/soft/StackCardSoft/index.js";
export * from "./components/soft/ProjectCardSoft/index.js";
export * from "./components/soft/TopBarSoft/index.js";
export * from "./components/soft/FooterSoft/index.js";
export * from "./components/soft/BottomNavSoft/index.js";
export * from "./components/soft/MenuOverlaySoft/index.js";
export * from "./components/soft/TabsSoft/index.js";
export * from "./components/soft/DateStripSoft/index.js";
export * from "./components/soft/CarouselSoft/index.js";
export * from "./components/soft/AudioPlayerSoft/index.js";
export * from "./components/soft/TextFieldSoft/index.js";
export * from "./components/soft/TextAreaSoft/index.js";
export * from "./components/soft/CheckboxSoft/index.js";
export * from "./components/soft/SwitchSoft/index.js";
export * from "./components/soft/RadioGroupSoft/index.js";
export * from "./components/soft/SelectSoft/index.js";
export * from "./components/soft/TableSoft/index.js";
export * from "./components/soft/BarChartSoft/index.js";
export * from "./components/soft/LineChartSoft/index.js";
export * from "./components/soft/DonutChartSoft/index.js";
export * from "./components/soft/SparklineSoft/index.js";

// Swiss look
export * from "./components/swiss/ButtonSwiss/index.js";
export * from "./components/swiss/IconButtonSwiss/index.js";
export * from "./components/swiss/TextLinkSwiss/index.js";
export * from "./components/swiss/TagSwiss/index.js";
export * from "./components/swiss/ChipSwiss/index.js";
export * from "./components/swiss/CardSwiss/index.js";
export * from "./components/swiss/StackCardSwiss/index.js";
export * from "./components/swiss/ProjectCardSwiss/index.js";
export * from "./components/swiss/TopBarSwiss/index.js";
export * from "./components/swiss/FooterSwiss/index.js";
export * from "./components/swiss/BottomNavSwiss/index.js";
export * from "./components/swiss/MenuOverlaySwiss/index.js";
export * from "./components/swiss/TabsSwiss/index.js";
export * from "./components/swiss/DateStripSwiss/index.js";
export * from "./components/swiss/CarouselSwiss/index.js";
export * from "./components/swiss/AudioPlayerSwiss/index.js";
export * from "./components/swiss/TextFieldSwiss/index.js";
export * from "./components/swiss/TextAreaSwiss/index.js";
export * from "./components/swiss/CheckboxSwiss/index.js";
export * from "./components/swiss/SwitchSwiss/index.js";
export * from "./components/swiss/RadioGroupSwiss/index.js";
export * from "./components/swiss/SelectSwiss/index.js";
export * from "./components/swiss/TableSwiss/index.js";
export * from "./components/swiss/BarChartSwiss/index.js";
export * from "./components/swiss/LineChartSwiss/index.js";
export * from "./components/swiss/DonutChartSwiss/index.js";
export * from "./components/swiss/SparklineSwiss/index.js";

// Chart types
export type { ChartDatum, ChartSeries } from "./lib/chartTypes.js";

// Overlays
export * from "./components/playful/ModalPlayful/index.js";
export * from "./components/soft/ModalSoft/index.js";
export * from "./components/swiss/ModalSwiss/index.js";
export * from "./components/playful/ToastRegionPlayful/index.js";
export * from "./components/soft/ToastRegionSoft/index.js";
export * from "./components/swiss/ToastRegionSwiss/index.js";
export { toast, createToastQueue, type ToastOptions, type ToastQueueHandle } from "./lib/toast.js";

// Decoration
export * from "./components/decoration/Shape/index.js";
export * from "./components/decoration/ShapeMosaic/index.js";
export * from "./components/decoration/Stamp/index.js";
export * from "./components/decoration/Pattern/index.js";
export * from "./components/decoration/Ribbon/index.js";
export * from "./components/decoration/SkewBar/index.js";
export * from "./components/decoration/KineticRule/index.js";
export * from "./components/decoration/Composition/index.js";
export type { TableColumn, TableSortDescriptor } from "./components/_base/Table/tableTypes.js";
