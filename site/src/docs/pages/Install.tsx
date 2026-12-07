import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import nativeReadme from "../../../../packages/react-native/README.md?raw";
import { usePlatform } from "../../platform/PlatformContext";
import { CodeBlock } from "./CodeBlock";
import { Markdown } from "./markdown";
import { H2, Page, P } from "./Prose";
import { readmeSection } from "./readme";

const CSS = `@import "tailwindcss";
@import "bauhaus-react/theme.css";
@source "../node_modules/bauhaus-react/dist";`;

const USAGE = `import { ButtonPlayful, DisplayHeading, ProjectCardPlayful, Grid } from "bauhaus-react";

export function Hero() {
  return (
    <>
      <DisplayHeading as="h1" size="4xl" echo>Lorem ipsum</DisplayHeading>
      <ButtonPlayful href="/start">Get started</ButtonPlayful>
      <Grid cols={3} gap="sm">
        <ProjectCardPlayful href="/components" initial="C" title="Components" tone="pink" />
      </Grid>
    </>
  );
}`;

const NATIVE_USAGE = `import { ScrollView } from "react-native";
import { ButtonPlayful, DisplayHeading, ProjectCardPlayful, Grid } from "bauhaus-react-native";

export function Home() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 24 }}>
      <DisplayHeading size="4xl" echo>Lorem ipsum</DisplayHeading>
      <ButtonPlayful href="https://example.com/start">Get started</ButtonPlayful>
      <Grid cols={3} gap="sm">
        <ProjectCardPlayful href="https://example.com/components" initial="C" title="Components" tone="pink" />
      </Grid>
    </ScrollView>
  );
}`;

const PEERS = "npx expo install react-native-svg react-native-reanimated react-native-worklets expo-font";

/** Install for the package chosen in the header. */
export function Install() {
  const { platform } = usePlatform();
  return platform === "native" ? <InstallNative /> : <InstallWeb />;
}

function InstallNative() {
  // Component pages link to #platform-differences; the router does not scroll to hashes itself.
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <Page title="Install" lead="bauhaus-react-native is the same set of components for React Native and Expo. Three looks, one import.">
      <H2>Requirements</H2>
      <Markdown>{readmeSection(nativeReadme, "Support matrix")}</Markdown>

      <H2>1. Add the package</H2>
      <CodeBlock code="npm install bauhaus-react-native" />

      <H2>2. Add the peers</H2>
      <P>Expo picks the versions that match your SDK. In a bare React Native app, install the same packages with your package manager.</P>
      <CodeBlock code={PEERS} />
      <P>
        <code>react-native-worklets</code> is the Reanimated 4 runtime. The library does not need{" "}
        <code>react-native-gesture-handler</code>.
      </P>

      <H2>3. Register the fonts</H2>
      <P>
        The package loads no fonts, and an unregistered family falls back silently to the system font. Register them once, as shown on{" "}
        <Link to="/docs/getting-started/theme" className="underline underline-offset-4">Theme &amp; fonts</Link>.
      </P>

      <H2>4. Use a component</H2>
      <P>Each look has its own components. You mix looks by choosing which one you import: ButtonPlayful, ButtonSwiss or ButtonSoft.</P>
      <CodeBlock code={NATIVE_USAGE} label="TSX" />
      <P>
        One naming rule: on look components, <code>tone</code> sets the accent; on look-agnostic primitives and decorations
        (Shape, Pattern, Stamp), <code>color</code> sets the paint.
      </P>
      <P>
        Every component accepts <code>style</code>, applied after the component's own styles, and <code>testID</code>. Pressables
        take <code>onPress</code>; an <code>href</code> is opened with <code>Linking</code> after it.
      </P>

      <h2 id="platform-differences" className="mt-6 scroll-mt-24 font-bh-grotesk text-2xl tracking-[-0.02em]">
        Platform differences
      </h2>
      <Markdown>{readmeSection(nativeReadme, "Platform differences")}</Markdown>
    </Page>
  );
}

function InstallWeb() {
  return (
    <Page title="Install" lead="bauhaus-react is a set of React components for Tailwind CSS v4. Three looks, one import.">
      <H2>Requirements</H2>
      <ul className="list-disc pl-5 text-bh-charcoal">
        <li>React 19</li>
        <li>Tailwind CSS 4 in your app</li>
      </ul>
      <P>
        Interactive components are built on the <code>react-aria</code> hooks and <code>react-stately</code>, which
        install automatically. These are marked <code>"use client"</code>, in every look: Tabs, MenuOverlay, Modal,
        ToastRegion (and the toast function), Carousel, DateStrip, AudioPlayer, Table, the forms (TextField, TextArea,
        Select, Checkbox, RadioGroup, Switch) and the charts (BarChart, LineChart, DonutChart, Sparkline). Everything
        else is safe in server components.
      </P>

      <H2>1. Add the package</H2>
      <CodeBlock code="pnpm add bauhaus-react" />

      <H2>2. Add the theme</H2>
      <P>In your main CSS file, import the theme and tell Tailwind to scan the package. Adjust the @source path so it is relative to your CSS file.</P>
      <CodeBlock code={CSS} label="CSS" />
      <P>
        The package does not bundle fonts: set them up once on the <Link to="/docs/getting-started/theme" className="underline underline-offset-4">Theme &amp; fonts</Link> page.
      </P>

      <H2>3. Use a component</H2>
      <P>Each look has its own components. You mix looks by choosing which one you import: ButtonPlayful, ButtonSwiss or ButtonSoft.</P>
      <CodeBlock code={USAGE} label="TSX" />
      <P>
        One naming rule: on look components, <code>tone</code> sets the accent; on look-agnostic primitives and decorations
        (Shape, Pattern, Stamp), <code>color</code> sets the paint.
      </P>
      <P>
        Every component accepts <code>className</code>, and your classes win over the component's own, including bh-* tokens.
      </P>

      <P>
        Next: <Link to="/docs/getting-started/theme" className="underline underline-offset-4">Theme &amp; fonts</Link>.
      </P>
    </Page>
  );
}
