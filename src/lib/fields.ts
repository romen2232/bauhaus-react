import type { FillColor, SoftTone } from "./palette.js";
import { BOX_FOCUS, RAC_FOCUS, SWISS_LABEL, SWISS_MOTION } from "./styles.js";

export type FieldClassSet = {
  root: string;
  label: string;
  required: string;
  description: string;
  error: string;
  errorMarker: string;
};

export type FormLook = "playful" | "soft" | "swiss";

const DISABLED = "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";

const PLAYFUL_INPUT = `h-11 w-full rounded-none border-2 border-bh-ink bg-bh-paper-white px-4 font-bh-body text-base text-bh-ink placeholder:text-bh-muted-text data-[focused]:shadow-bh-hard ${DISABLED} ${RAC_FOCUS}`;
// Charcoal mixed 15% towards sand: 4.56:1 on sand (bh-muted-text is only 3.63:1) and still lighter than the ink text.
// Written out in full below: Tailwind only generates classes it finds as static literals.
// Soft has no coloured borders, so an invalid control gets a red ring outside the field; the nearest
// `group` is the field root (or the toggle label), both of which carry `data-invalid`.
const SOFT_INVALID = "group-data-[invalid]:ring-2 group-data-[invalid]:ring-bh-red";
const SOFT_BASE = `w-full border border-bh-charcoal bg-bh-sand px-5 font-bh-body text-base text-bh-ink placeholder:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))] ${SOFT_INVALID} ${DISABLED} ${RAC_FOCUS}`;
const SOFT_INPUT = `h-11 rounded-full ${SOFT_BASE}`;
const SWISS_INPUT_BASE = `h-11 w-full rounded-none border-0 border-b border-bh-ink bg-transparent px-0 font-bh-grotesk text-base font-normal text-bh-ink placeholder:text-bh-muted-text ${DISABLED} ${SWISS_MOTION} ${RAC_FOCUS}`;
const SWISS_INPUT = `${SWISS_INPUT_BASE} data-[invalid]:border-bh-accent`;

/** Class maps for text-like fields, one per look. Static literals only. */
export const FIELD_CLASSES: Record<
  FormLook,
  FieldClassSet & { control: string; input: string; textarea: string }
> = {
  playful: {
    root: "group flex flex-col gap-2",
    label: "font-bh-display text-sm font-black uppercase tracking-wide text-bh-ink",
    required: "ml-1 font-bh-body text-xs font-normal normal-case tracking-normal text-bh-muted-text",
    description: "font-bh-body text-sm text-bh-muted-text",
    control:
      "relative before:absolute before:inset-y-0 before:left-0 before:hidden before:w-1 before:bg-bh-red group-data-[invalid]:before:block",
    input: PLAYFUL_INPUT,
    textarea: `${PLAYFUL_INPUT} h-auto min-h-24 py-3`,
    error: "flex items-start gap-2 font-bh-body text-sm text-bh-ink",
    errorMarker: "mt-1 size-3 shrink-0 bg-bh-red",
  },
  soft: {
    root: "group flex flex-col gap-2",
    label: "font-bh-display text-sm font-normal text-bh-charcoal",
    required: "ml-1 font-bh-body text-xs font-normal normal-case tracking-normal text-bh-muted-text",
    description: "font-bh-body text-sm text-bh-muted-text",
    control: "",
    input: SOFT_INPUT,
    textarea: `rounded-bh-soft ${SOFT_BASE} min-h-24 py-3`,
    error: "flex items-start gap-2 font-bh-body text-sm text-bh-ink",
    errorMarker: "mt-1.5 size-2 shrink-0 rounded-full bg-bh-red",
  },
  swiss: {
    root: "group flex flex-col gap-2",
    label: `${SWISS_LABEL} text-bh-muted-text`,
    required: "ml-1 normal-case tracking-normal",
    description: "font-bh-grotesk text-sm text-bh-muted-text",
    control: "",
    input: SWISS_INPUT,
    textarea: `${SWISS_INPUT} h-auto min-h-24 py-3`,
    error: "font-bh-grotesk text-sm text-bh-ink",
    errorMarker: "",
  },
};

/** Playful checked state: `FILL_CLASSES` behind a `data-[checked]:` prefix (static literals). */
export const PLAYFUL_CHECKED: Record<FillColor, string> = {
  red: "data-[checked]:bg-bh-red data-[checked]:text-bh-ink",
  yellow: "data-[checked]:bg-bh-yellow data-[checked]:text-bh-ink",
  blue: "data-[checked]:bg-bh-blue data-[checked]:text-bh-paper",
  navy: "data-[checked]:bg-bh-navy data-[checked]:text-bh-paper",
  sky: "data-[checked]:bg-bh-sky data-[checked]:text-bh-ink",
  pink: "data-[checked]:bg-bh-pink data-[checked]:text-bh-ink",
  orange: "data-[checked]:bg-bh-orange data-[checked]:text-bh-ink",
  ink: "data-[checked]:bg-bh-ink data-[checked]:text-bh-paper",
  paper: "data-[checked]:bg-bh-paper data-[checked]:text-bh-ink",
};

/** Soft checked state: `SOFT_TONE_CLASSES` behind a `data-[checked]:` prefix (static literals). */
export const SOFT_CHECKED: Record<SoftTone, string> = {
  red: "data-[checked]:bg-bh-red data-[checked]:text-bh-ink",
  yellow: "data-[checked]:bg-bh-yellow data-[checked]:text-bh-ink",
  blue: "data-[checked]:bg-bh-blue data-[checked]:text-bh-paper",
  neutral: "data-[checked]:bg-bh-charcoal data-[checked]:text-bh-paper",
};

/** Soft unchecked controls: 1px charcoal outline so the boundary reaches 3:1 (WCAG 1.4.11). */
export const SOFT_OFF = {
  checkbox: "border border-bh-charcoal bg-bh-sand",
  radio: "border border-bh-charcoal bg-bh-sand",
  track: "border border-bh-charcoal bg-bh-sand",
  thumb: "bg-bh-charcoal",
};

// The root-level `group` on toggle controls is safe only while no ancestor element sets its own
// `group` state that these `group-data-[...]` variants could match. A `group-data-[invalid]` or
// `group-data-[disabled]` on a radio-level class would match the RadioGroup root and leak to
// every radio; use a named group (`group/radio`) before adding such a variant.
const TOGGLE_BUTTON = "group flex items-start gap-3 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";
const BOX_BASE = `mt-0.5 flex size-6 shrink-0 items-center justify-center ${BOX_FOCUS}`;

/** Option text of a checkbox, switch or radio: body-size ink, the same in every control of a look. */
const OPTION_LABEL: Record<FormLook, string> = {
  playful: "font-bh-body text-base text-bh-ink",
  soft: "font-bh-body text-base text-bh-ink",
  swiss: "font-bh-grotesk text-base text-bh-ink",
};

// Invalid vocabulary per look, read from the toggle label (`group`, carries `data-invalid`).
const PLAYFUL_INVALID = "group-data-[invalid]:border-bh-red";
const SWISS_INVALID = "group-data-[invalid]:border-bh-accent";

export type CheckboxClassSet = FieldClassSet & {
  button: string;
  box: string;
  indicator: string;
  /** Option text next to the box; `label` stays the field-level label style. */
  optionLabel: string;
};

/** Class maps for Checkbox, one per look. The Playful and Soft checked fill is added by the skin. */
export const CHECKBOX_CLASSES: Record<FormLook, CheckboxClassSet> = {
  playful: {
    root: "flex flex-col gap-2",
    button: TOGGLE_BUTTON,
    box: `${BOX_BASE} rounded-none border-2 border-bh-ink bg-bh-paper-white ${PLAYFUL_INVALID}`,
    indicator: "font-bh-body text-base font-black leading-none",
    optionLabel: OPTION_LABEL.playful,
    label: "font-bh-display text-sm font-black uppercase tracking-wide text-bh-ink",
    required: "ml-1 font-bh-body text-xs font-normal normal-case tracking-normal text-bh-muted-text",
    description: "font-bh-body text-sm text-bh-muted-text",
    error: "flex items-start gap-2 font-bh-body text-sm text-bh-ink",
    errorMarker: "mt-1 size-3 shrink-0 bg-bh-red",
  },
  soft: {
    root: "flex flex-col gap-2",
    button: TOGGLE_BUTTON,
    box: `${BOX_BASE} rounded-bh-soft-sm ${SOFT_OFF.checkbox} ${SOFT_INVALID}`,
    indicator: "font-bh-body text-base font-bold leading-none",
    optionLabel: OPTION_LABEL.soft,
    label: "font-bh-display text-sm font-normal text-bh-charcoal",
    required: "ml-1 font-bh-body text-xs font-normal normal-case tracking-normal text-bh-muted-text",
    description: "font-bh-body text-sm text-bh-muted-text",
    error: "flex items-start gap-2 font-bh-body text-sm text-bh-ink",
    errorMarker: "mt-1.5 size-2 shrink-0 rounded-full bg-bh-red",
  },
  swiss: {
    root: "flex flex-col gap-2",
    button: TOGGLE_BUTTON,
    box: `${BOX_BASE} rounded-none border border-bh-ink bg-transparent data-[checked]:bg-bh-ink data-[checked]:text-bh-paper-white ${SWISS_INVALID} ${SWISS_MOTION}`,
    indicator: "font-bh-grotesk text-base font-normal leading-none",
    optionLabel: OPTION_LABEL.swiss,
    label: `${SWISS_LABEL} text-bh-muted-text`,
    required: "ml-1 normal-case tracking-normal",
    description: "font-bh-grotesk text-sm text-bh-muted-text",
    error: "flex items-start gap-2 font-bh-grotesk text-sm text-bh-ink",
    // The accent sits on the invalid control (one accent per field), so the message has no marker.
    errorMarker: "",
  },
};

export type SwitchClassSet = FieldClassSet & { button: string; track: string; thumb: string; optionLabel: string };

const TRACK_BASE = `mt-0.5 flex shrink-0 items-center ${BOX_FOCUS}`;
const THUMB_MOTION = "motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out";

/**
 * Class maps for Switch, one per look. The Playful and Soft on-fill is added by the skin.
 * Soft and Swiss move the thumb with `ml-auto` (their look rules forbid translate).
 */
export const SWITCH_CLASSES: Record<FormLook, SwitchClassSet> = {
  playful: {
    root: CHECKBOX_CLASSES.playful.root,
    button: TOGGLE_BUTTON,
    track: `${TRACK_BASE} h-7 w-12 rounded-full border-2 border-bh-ink bg-bh-paper-white ${PLAYFUL_INVALID}`,
    thumb: `ml-0.5 size-4 rounded-full border-2 border-bh-ink bg-bh-ink data-[checked]:translate-x-6 data-[checked]:bg-bh-paper-white ${THUMB_MOTION}`,
    optionLabel: CHECKBOX_CLASSES.playful.optionLabel,
    label: CHECKBOX_CLASSES.playful.label,
    required: CHECKBOX_CLASSES.playful.required,
    description: CHECKBOX_CLASSES.playful.description,
    error: CHECKBOX_CLASSES.playful.error,
    errorMarker: CHECKBOX_CLASSES.playful.errorMarker,
  },
  soft: {
    root: CHECKBOX_CLASSES.soft.root,
    button: TOGGLE_BUTTON,
    track: `${TRACK_BASE} h-7 w-12 rounded-full ${SOFT_OFF.track} ${SOFT_INVALID}`,
    thumb: `ml-1 size-4 rounded-full border border-bh-charcoal ${SOFT_OFF.thumb} data-[checked]:ml-auto data-[checked]:mr-1 data-[checked]:bg-bh-paper`,
    optionLabel: CHECKBOX_CLASSES.soft.optionLabel,
    label: CHECKBOX_CLASSES.soft.label,
    required: CHECKBOX_CLASSES.soft.required,
    description: CHECKBOX_CLASSES.soft.description,
    error: CHECKBOX_CLASSES.soft.error,
    errorMarker: CHECKBOX_CLASSES.soft.errorMarker,
  },
  swiss: {
    root: CHECKBOX_CLASSES.swiss.root,
    button: TOGGLE_BUTTON,
    track: `${TRACK_BASE} h-7 w-12 rounded-none border border-bh-ink bg-transparent data-[checked]:bg-bh-ink ${SWISS_INVALID} ${SWISS_MOTION}`,
    thumb: "ml-1 size-5 bg-bh-ink data-[checked]:ml-auto data-[checked]:mr-1 data-[checked]:bg-bh-paper-white",
    optionLabel: CHECKBOX_CLASSES.swiss.optionLabel,
    label: CHECKBOX_CLASSES.swiss.label,
    required: CHECKBOX_CLASSES.swiss.required,
    description: CHECKBOX_CLASSES.swiss.description,
    error: CHECKBOX_CLASSES.swiss.error,
    errorMarker: CHECKBOX_CLASSES.swiss.errorMarker,
  },
};

export type RadioClassSet = FieldClassSet & {
  options: string;
  radio: string;
  circle: string;
  dot: string;
  optionLabel: string;
};

// RadioGroup root `group`: safe only because the root emits no `data-focus-visible`, so
// `BOX_FOCUS` on a circle can only match its own radio label. Keep it that way.
const RADIO_ROOT = "group flex flex-col gap-2";
const RADIO_OPTIONS =
  "flex flex-col gap-3 group-data-[orientation=horizontal]:flex-row group-data-[orientation=horizontal]:flex-wrap group-data-[orientation=horizontal]:gap-x-6";
// Swiss keeps one accent per field: instead of tinting every circle, the option list gets a 1px accent
// rule on its left edge, drawn by an absolutely positioned pseudo-element inside the list. The padding
// is identical in both states, so nothing shifts and nothing hangs outside the field.
const SWISS_RADIO_OPTIONS = `${RADIO_OPTIONS} relative pl-3 before:absolute before:inset-y-0 before:left-0 before:w-px group-data-[invalid]:before:bg-bh-accent`;
const RADIO_CIRCLE = `mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${BOX_FOCUS}`;
// The checked circle is filled by the skin and sets the text colour; the dot is that colour.
const RADIO_DOT = "hidden size-2.5 rounded-full bg-current data-[checked]:block";

/**
 * Class maps for RadioGroup, one per look. The Playful and Soft checked fill is added to
 * `circle` by the skin. Swiss keeps a round radio (a square one reads as a checkbox).
 */
export const RADIO_CLASSES: Record<FormLook, RadioClassSet> = {
  playful: {
    root: RADIO_ROOT,
    options: RADIO_OPTIONS,
    radio: TOGGLE_BUTTON,
    circle: `${RADIO_CIRCLE} border-2 border-bh-ink bg-bh-paper-white ${PLAYFUL_INVALID}`,
    dot: RADIO_DOT,
    optionLabel: OPTION_LABEL.playful,
    label: CHECKBOX_CLASSES.playful.label,
    required: CHECKBOX_CLASSES.playful.required,
    description: CHECKBOX_CLASSES.playful.description,
    error: CHECKBOX_CLASSES.playful.error,
    errorMarker: CHECKBOX_CLASSES.playful.errorMarker,
  },
  soft: {
    root: RADIO_ROOT,
    options: RADIO_OPTIONS,
    radio: TOGGLE_BUTTON,
    circle: `${RADIO_CIRCLE} ${SOFT_OFF.radio} ${SOFT_INVALID}`,
    dot: RADIO_DOT,
    optionLabel: OPTION_LABEL.soft,
    label: CHECKBOX_CLASSES.soft.label,
    required: CHECKBOX_CLASSES.soft.required,
    description: CHECKBOX_CLASSES.soft.description,
    error: CHECKBOX_CLASSES.soft.error,
    errorMarker: CHECKBOX_CLASSES.soft.errorMarker,
  },
  swiss: {
    root: RADIO_ROOT,
    options: SWISS_RADIO_OPTIONS,
    radio: TOGGLE_BUTTON,
    circle: `${RADIO_CIRCLE} border border-bh-ink bg-transparent data-[checked]:bg-bh-ink data-[checked]:text-bh-paper-white ${SWISS_MOTION}`,
    dot: RADIO_DOT,
    optionLabel: OPTION_LABEL.swiss,
    label: CHECKBOX_CLASSES.swiss.label,
    required: CHECKBOX_CLASSES.swiss.required,
    description: CHECKBOX_CLASSES.swiss.description,
    error: CHECKBOX_CLASSES.swiss.error,
    errorMarker: CHECKBOX_CLASSES.swiss.errorMarker,
  },
};

export type SelectClassSet = FieldClassSet & {
  control: string;
  trigger: string;
  value: string;
  chevron: string;
  popover: string;
  listbox: string;
  option: string;
  check: string;
  empty: string;
};

// Layout shared by the trigger, chevron, popover, option, check and empty state of every look.
const SELECT_TRIGGER = "flex items-center justify-between text-left";
const SELECT_CHEVRON = "ml-2 shrink-0";
const SELECT_POPOVER = "min-w-(--trigger-width) motion-safe:transition-opacity data-[entering]:opacity-0 data-[exiting]:opacity-0";
const SELECT_OPTION = "flex items-center justify-between";
const SELECT_CHECK = "ml-2";
// The listbox only takes focus itself when it is empty; options carry focus otherwise.
const SELECT_LISTBOX = `max-h-64 overflow-auto ${RAC_FOCUS}`;

/** Field-level slots a Select shares with the text-like fields of the same look. */
const selectFieldParts = (look: FormLook): FieldClassSet & { control: string } => {
  const { root, label, required, description, error, errorMarker, control } = FIELD_CLASSES[look];
  return { root, label, required, description, error, errorMarker, control };
};

/**
 * Class maps for Select, one per look. The Select root is a `group` that carries `data-invalid`;
 * the trigger button does not emit it, so the Swiss invalid rule reads `group-data-[invalid]:` from
 * the root. The popover renders in a portal, so nothing inside it can match that group. Option
 * state reads the option's own `data-[focused]`, `data-[selected]` and `data-[disabled]`.
 */
export const SELECT_CLASSES: Record<FormLook, SelectClassSet> = {
  playful: {
    ...selectFieldParts("playful"),
    trigger: `${FIELD_CLASSES.playful.input} ${SELECT_TRIGGER}`,
    value: "data-[placeholder]:text-bh-muted-text",
    chevron: SELECT_CHEVRON,
    popover: `${SELECT_POPOVER} border-2 border-bh-ink bg-bh-paper-white shadow-bh-hard motion-safe:duration-150 motion-safe:ease-out`,
    listbox: SELECT_LISTBOX,
    option: `${SELECT_OPTION} px-4 py-2 font-bh-body text-sm text-bh-ink data-[focused]:bg-bh-yellow ${DISABLED} ${RAC_FOCUS}`,
    check: SELECT_CHECK,
    empty: "px-4 py-2 font-bh-body text-sm text-bh-muted-text",
  },
  soft: {
    ...selectFieldParts("soft"),
    trigger: `${FIELD_CLASSES.soft.input} ${SELECT_TRIGGER}`,
    value: "data-[placeholder]:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))]",
    chevron: SELECT_CHEVRON,
    popover: `${SELECT_POPOVER} rounded-bh-soft bg-bh-sand p-1 motion-safe:duration-200`,
    listbox: SELECT_LISTBOX,
    option: `${SELECT_OPTION} rounded-full px-4 py-2 font-bh-body text-sm text-bh-ink data-[focused]:bg-bh-charcoal data-[focused]:text-bh-paper ${DISABLED} ${RAC_FOCUS}`,
    check: SELECT_CHECK,
    empty: "px-4 py-2 font-bh-body text-sm text-bh-charcoal",
  },
  swiss: {
    ...selectFieldParts("swiss"),
    // The trigger button never emits data-invalid; the root group does.
    trigger: `${SWISS_INPUT_BASE} group-data-[invalid]:border-bh-accent ${SELECT_TRIGGER}`,
    value: "data-[placeholder]:text-bh-muted-text",
    chevron: SELECT_CHEVRON,
    popover: `${SELECT_POPOVER} rounded-none border border-bh-rule bg-bh-paper-white motion-safe:duration-200`,
    listbox: SELECT_LISTBOX,
    option: `${SELECT_OPTION} px-3 py-2 font-bh-grotesk text-sm text-bh-muted-text data-[focused]:text-bh-ink data-[selected]:text-bh-ink ${DISABLED} ${RAC_FOCUS}`,
    check: SELECT_CHECK,
    empty: "px-3 py-2 font-bh-grotesk text-sm text-bh-muted-text",
  },
};
