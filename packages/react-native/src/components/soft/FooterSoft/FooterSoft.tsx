import { footerSoftRecipe } from "@bauhaus/core";
import type { FooterOwnProps } from "@bauhaus/core";
import { FooterBase } from "../../_base/Footer/FooterBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type FooterSoftProps = FooterOwnProps & NativeViewExtras;

/** Soft footer. Columns stack below md and lay out in rows of up to six from md. */
export function FooterSoft(props: FooterSoftProps) {
  return <FooterBase {...props} recipe={footerSoftRecipe()} />;
}
