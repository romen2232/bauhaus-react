import { Link } from "react-router";
import nativeReadme from "../../../../packages/react-native/README.md?raw";
import { usePlatform } from "../../platform/PlatformContext";
import { CodeBlock } from "./CodeBlock";
import { Markdown } from "./markdown";
import { H2, Page, P } from "./Prose";
import { readmeSection } from "./readme";

const FONT_IMPORTS = `@import "@fontsource/outfit/300.css"; /* Soft look: light weights */
@import "@fontsource/outfit/400.css";
@import "@fontsource/outfit/700.css";
@import "@fontsource/outfit/800.css";
@import "@fontsource-variable/inter";
@import "@fontsource/inter-tight/400.css";`;

const OVERRIDE = `@theme {
  --color-bh-red: #e63b2e;
}`;

/** Theme and fonts for the package chosen in the header. */
export function Theme() {
  const { platform } = usePlatform();
  return platform === "native" ? <ThemeNative /> : <ThemeWeb />;
}

function ThemeNative() {
  return (
    <Page title="Theme & fonts" lead="The design tokens are compiled into every component: there is no stylesheet to load.">
      <H2>Fonts</H2>
      <Markdown>{readmeSection(nativeReadme, "Fonts")}</Markdown>

      <H2>Tokens</H2>
      <P>
        Colours, type sizes and spacing are the web theme's tokens, compiled in. There are no CSS variables to override: change a
        single component with its <code>style</code> prop, which is applied after the component's own styles.
      </P>
      <P>
        To colour your own views to match, import the palettes: <code>HEX</code> (the fills), <code>SWISS_HEX</code>,{" "}
        <code>SOFT_HEX</code>; <code>TEXT_ON</code> and <code>SOFT_TONE_TEXT_ON</code> name the text colour (ink or paper) that
        passes WCAG AA on each fill. See the <Link to="/docs/colour" className="underline underline-offset-4">Colour page</Link> for every value.
      </P>
      <CodeBlock code={'import { Text, View } from "react-native";\nimport { HEX, TEXT_ON } from "bauhaus-react-native";\n\n<View style={{ backgroundColor: HEX.blue }}>\n  <Text style={{ color: HEX[TEXT_ON.blue] }}>On blue</Text>\n</View>'} label="TSX" />
    </Page>
  );
}

function ThemeWeb() {
  return (
    <Page title="Theme & fonts" lead="Every design decision is a CSS variable, exposed as a Tailwind utility.">
      <H2>Fonts</H2>
      <P>
        The package does not bundle fonts. The theme expects Outfit (display), Inter (body) and Inter Tight (grotesk display,
        used by the Swiss look), and falls back to system sans-serif.
      </P>
      <CodeBlock code="pnpm add @fontsource/outfit @fontsource-variable/inter @fontsource/inter-tight" />
      <CodeBlock code={FONT_IMPORTS} label="CSS" />

      <H2>Tokens</H2>
      <P>
        Every token is a CSS variable prefixed <code>bh-</code>: <code>bg-bh-red</code>, <code>font-bh-display</code>,{" "}
        <code>shadow-bh-hard</code>, <code>animate-bh-spin</code>. To override one, redefine it after the import.
      </P>
      <CodeBlock code={OVERRIDE} label="CSS" />
      <P>
        Fill colours are red, yellow, blue, navy, sky, pink, orange, ink and paper. Components choose the text colour on each
        fill for WCAG AA contrast. Yellow is never used as a text colour. See the{" "}
        <Link to="/docs/colour" className="underline underline-offset-4">Colour page</Link> for every token.
      </P>

      <H2>Look-specific tokens</H2>
      <ul className="list-disc pl-5 text-bh-charcoal">
        <li><code>bh-sand</code>: a Soft surface colour (takes ink text).</li>
        <li><code>rounded-bh-soft</code>: the 20px radius of Soft panels.</li>
        <li><code>rounded-bh-soft-sm</code>: the 6px radius for Soft elements under 32px (a checkbox, bar ends), so they never round into pills.</li>
        <li><code>font-bh-grotesk</code>: Inter Tight, the Swiss look's type.</li>
        <li>
          <code>bh-accent</code>: the Swiss look's single accent, red by default. It fails AA for small text on white, so Swiss
          components use it only as a fill or a rule.
        </li>
      </ul>
    </Page>
  );
}
