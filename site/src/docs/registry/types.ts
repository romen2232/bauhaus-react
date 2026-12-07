import type { ReactNode } from "react";
import type { SingleLook } from "../../look/LookContext";

export const GROUPS = [
  "Actions",
  "Forms",
  "Overlays",
  "Navigation",
  "Data & charts",
  "Media & cards",
  "Layout & type",
  "Decoration",
] as const;
export type Group = (typeof GROUPS)[number];

export type PlaygroundValues = Record<string, unknown>;
export type Control = {
  prop: string;
  kind: "text" | "boolean" | "select";
  options?: string[];
  initial: string | boolean;
};
export type Demo = (values: PlaygroundValues) => ReactNode;
/** `nativeSnippet` replaces the web snippet when the web code does not carry over to React Native. */
export type Snippets = { snippet: string; nativeSnippet?: string };
export type LookDemo = Snippets & { exportName: string; demo: Demo };
export type PrincipleId = `p${number}`;

/** One docs page. Exactly one of `looks` (a component with Playful/Swiss/Soft skins) or `agnostic`. */
export type DocEntry = {
  slug: string;
  title: string;
  group: Group;
  purpose: string;
  /** Plain-language paragraphs for a component whose purpose is not obvious from its preview. */
  about?: string[];
  principles: PrincipleId[];
  looks?: Partial<Record<SingleLook, LookDemo>>;
  agnostic?: Snippets & { exportNames: string[]; demo: Demo };
  controls: Control[];
  dos: string[];
  donts: string[];
  a11y: string[];
  /** Copy that replaces the fields above on the bauhaus-react-native docs, where the web wording does not hold. */
  native?: Partial<EntryCopy>;
};

/** The written guidance of a docs page. */
export type EntryCopy = Pick<DocEntry, "purpose" | "about" | "dos" | "donts" | "a11y">;
