import type { FillColor, SoftTone } from "./palette.js";
import { RAC_FOCUS, SWISS_LABEL, SWISS_MOTION } from "./styles.js";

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
const SOFT_BASE = `w-full border border-bh-charcoal bg-bh-sand px-5 font-bh-body text-base text-bh-ink placeholder:text-bh-charcoal ${DISABLED} ${RAC_FOCUS}`;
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
    value: "data-[placeholder]:text-bh-charcoal",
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
