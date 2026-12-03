import { footerPlayfulRecipe } from "@bauhaus/core";
import type { FooterOwnProps } from "@bauhaus/core";
import { FooterBase } from "../../_base/Footer/FooterBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type FooterPlayfulProps = FooterOwnProps & NativeViewExtras;

/** Playful footer. Columns stack below md and lay out in rows of up to six from md. */
export function FooterPlayful(props: FooterPlayfulProps) {
  return <FooterBase {...props} recipe={footerPlayfulRecipe()} />;
}
