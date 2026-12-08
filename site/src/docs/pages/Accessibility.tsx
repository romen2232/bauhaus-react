import { color } from "@bauhaus/tokens";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { contrastRatio, formatRatio, grade } from "./contrast";
import { H2, Page, P } from "./Prose";

type Token = keyof typeof color;
type Pair = { fg: Token; bg: Token; what: string };

const name = (token: Token) => `bh-${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
const ratio = (a: Token, b: Token) => contrastRatio(color[a], color[b]);

const GROUNDS = ["ink", "paper", "paperWhite"] as const;

/** Text pairs to avoid. `largeTextPasses` marks those still allowed from 24px (or 18.66px bold). */
export const AVOID: readonly (Pair & { largeTextPasses: boolean })[] = [
  { fg: "yellow", bg: "paper", what: "Yellow as text", largeTextPasses: false },
  { fg: "yellow", bg: "paperWhite", what: "Yellow as text", largeTextPasses: false },
  { fg: "paperWhite", bg: "red", what: "Small white text on bh-accent", largeTextPasses: true },
  { fg: "paper", bg: "red", what: "Small paper text on bh-accent", largeTextPasses: true },
  { fg: "red", bg: "paper", what: "Small red text on paper", largeTextPasses: true },
  { fg: "ink", bg: "charcoal", what: "Ink text on charcoal", largeTextPasses: false },
  { fg: "muted", bg: "sand", what: "Muted on sand", largeTextPasses: false },
  { fg: "mutedText", bg: "sand", what: "Small muted text on sand", largeTextPasses: true },
  { fg: "muted", bg: "paper", what: "Muted as text on paper", largeTextPasses: false },
  { fg: "mutedText", bg: "ink", what: "Small muted text on ink", largeTextPasses: true },
  { fg: "blue", bg: "ink", what: "Small blue text on ink", largeTextPasses: true },
];

/** What a charcoal surface (a CardSoft header, FooterSoft, your own) does to neutral Soft controls and secondary text. */
export const SOFT_CHARCOAL: readonly Pair[] = [
  { fg: "charcoal", bg: "charcoal", what: "The \"on\" track of a neutral SwitchSoft, against the surface" },
  { fg: "charcoal", bg: "charcoal", what: "The selected date tile of a DateStripSoft, against the surface" },
  { fg: "mutedText", bg: "charcoal", what: "Description text and the \"(required)\" marker of a Soft field" },
];

export const NON_TEXT: readonly Pair[] = [
  { fg: "ink", bg: "paper", what: "Ink focus ring on paper" },
  { fg: "paper", bg: "charcoal", what: "Paper focus ring on charcoal" },
  { fg: "charcoal", bg: "sand", what: "Charcoal outline of a Soft control on sand" },
  { fg: "blue", bg: "rule", what: "Blue ProgressRule fill on its track" },
  { fg: "yellow", bg: "rule", what: "Yellow ProgressRule fill on its track" },
  { fg: "yellow", bg: "paper", what: "Yellow shape that carries meaning on paper" },
  { fg: "sand", bg: "paper", what: "Sand fill as the only edge of a control on paper" },
  { fg: "rule", bg: "paper", what: "Hairline as the only edge of a control on paper" },
  { fg: "ink", bg: "charcoal", what: "Ink focus ring on charcoal" },
];

const HEAD = "border-b border-bh-ink font-bh-mono text-xs uppercase tracking-[0.1em]";
const CELL = "py-2 pr-4 align-top";

function Table({ label, columns, children }: { label: string; columns: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table aria-label={label} className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className={HEAD}>
            {columns.map((c) => (
              <th key={c} scope="col" className="py-2 pr-4">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const swatch = (token: Token) => <span aria-hidden="true" className="mr-2 inline-block size-3 border border-bh-ink" style={{ backgroundColor: color[token] }} />;

function PairCells({ fg, bg }: Pair) {
  return (
    <>
      <td className={`${CELL} font-bh-mono whitespace-nowrap`}>
        {swatch(fg)}
        {name(fg)} on {swatch(bg)}
        {name(bg)}
      </td>
      <td className={`${CELL} font-bh-mono`}>{formatRatio(ratio(fg, bg))}</td>
    </>
  );
}

export function Accessibility() {
  return (
    <Page
      title="Accessibility"
      lead="A Bauhaus project must be accessible: form follows function, and a page some people cannot read does not function. The target is WCAG 2.2 level AA."
    >
      <P>
        The components handle roles, names and keyboard support. Colour is your part: the saturated palette makes it easy to build
        a pair nobody can read. Every ratio on this page is computed from the library's colour tokens. If you override a token,
        check your pairs again.
      </P>

      <H2>Text contrast</H2>
      <P>
        Normal text needs 4.5:1. Large text, from 24px or 18.66px bold, needs 3:1 ("Large only" below). <code>bh-accent</code>{" "}
        follows <code>bh-red</code>, so read its values from the red row.
      </P>
      <Table label="Contrast of every colour" columns={["Colour", ...GROUNDS.map((g) => `On ${name(g)}`)]}>
        {(Object.keys(color) as Token[]).map((token) => (
          <tr key={token} className="border-b border-bh-rule">
            <th scope="row" className={`${CELL} font-bh-mono font-normal whitespace-nowrap`}>
              {swatch(token)}
              {name(token)}
            </th>
            {GROUNDS.map((ground) => (
              <td key={ground} className={CELL}>
                <span className="font-bh-mono">{formatRatio(ratio(token, ground))}</span> {grade(ratio(token, ground))}
              </td>
            ))}
          </tr>
        ))}
      </Table>

      <H2>Pairs not to use</H2>
      <Table label="Pairs not to use" columns={["Do not", "Pair", "Ratio", "Large text"]}>
        {AVOID.map((pair) => (
          <tr key={`${pair.fg}-${pair.bg}`} className="border-b border-bh-rule">
            <td className={CELL}>{pair.what}</td>
            <PairCells {...pair} />
            <td className={CELL}>{pair.largeTextPasses ? "Allowed" : "Not allowed"}</td>
          </tr>
        ))}
      </Table>
      <P>
        Yellow is a fill with ink text, never a text colour on a light ground. On <code>bh-accent</code>, write in ink (
        {formatRatio(ratio("ink", "red"))}).
      </P>

      <section aria-labelledby="soft-charcoal" className="flex flex-col gap-4">
        <h2 id="soft-charcoal" className="mt-6 font-bh-grotesk text-2xl tracking-[-0.02em]">
          Avoid: neutral Soft controls on charcoal
        </h2>
        <P>
          Soft control labels and errors take the colour of their ground, but control fills and secondary text do not. On charcoal (a
          CardSoft header, FooterSoft or your own surface) these are hard or impossible to see. Put controls and any description in the
          paper body of a CardSoft, or on another light surface, instead. A switch can stay on charcoal with <code>tone="yellow"</code> ({formatRatio(ratio("yellow", "charcoal"))}); its red and blue
          tracks are below 3:1 on charcoal too.
        </P>
        <Table label="Neutral Soft controls on charcoal" columns={["What you lose", "Pair", "Ratio"]}>
          {SOFT_CHARCOAL.map((pair) => (
            <tr key={pair.what} className="border-b border-bh-rule">
              <td className={CELL}>{pair.what}</td>
              <PairCells {...pair} />
            </tr>
          ))}
        </Table>
      </section>

      <H2>Non-text contrast</H2>
      <P>
        Control edges, states, focus rings and graphics that carry meaning need 3:1 against what is next to them (WCAG 1.4.11).
        Pure decoration is exempt.
      </P>
      <Table label="Non-text contrast" columns={["Element", "Pair", "Ratio", "3:1"]}>
        {NON_TEXT.map((pair) => (
          <tr key={pair.what} className="border-b border-bh-rule">
            <td className={CELL}>{pair.what}</td>
            <PairCells {...pair} />
            <td className={CELL}>{ratio(pair.fg, pair.bg) >= 3 ? "Pass" : "Fail"}</td>
          </tr>
        ))}
      </Table>
      <P>
        Never let colour be the only signal (WCAG 1.4.1): add a word, a shape or a position. See <Link className="underline" to="/docs/colour">Colour</Link>.
      </P>

      <H2>Reduced motion</H2>
      <P>
        Component animation and movement run only when the user has not asked for reduced motion: Tailwind's <code>motion-safe:</code>{" "}
        on web, the OS reduce-motion setting on native. Do the same for motion you add, and never autoplay audio.
      </P>

      <H2>Focus rings</H2>
      <P>
        On web, interactive components draw a 2px ring on keyboard focus. It is ink, and paper on dark surfaces such as the CardSoft header and FooterSoft. Do
        not remove it. On your own ink, navy or charcoal surfaces, set the ring to paper (for example{" "}
        <code>focus-visible:outline-bh-paper</code>).
      </P>

      <H2>Required labels</H2>
      <P>
        Every control needs a name. Form fields require <code>label</code> (<code>hideLabel</code> hides it visually and keeps the
        name), icon buttons require <code>aria-label</code>, charts require <code>title</code>, tables require{" "}
        <code>aria-label</code> or <code>aria-labelledby</code>, and Avatar requires <code>alt</code>. A required field says "(required)" in words, not with a red
        asterisk. Left empty, it says "This field is required." once the person leaves it or submits the form, and any invalid field
        shows text, linked to the control, never colour alone. A ProgressRule without <code>label</code> is hidden from assistive tech.
      </P>
    </Page>
  );
}
