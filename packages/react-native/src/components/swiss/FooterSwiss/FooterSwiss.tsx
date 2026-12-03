import { footerSwissRecipe } from "@bauhaus/core";
import type { FooterOwnProps } from "@bauhaus/core";
import { FooterBase } from "../../_base/Footer/FooterBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type FooterSwissProps = FooterOwnProps & NativeViewExtras;

/** Swiss footer. Columns stack below md and lay out in rows of up to six from md. */
export function FooterSwiss(props: FooterSwissProps) {
  return <FooterBase {...props} recipe={footerSwissRecipe()} />;
}
