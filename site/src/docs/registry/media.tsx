import {
  AudioPlayerPlayful,
  AudioPlayerSoft,
  AudioPlayerSwiss,
  Avatar,
  CardPlayful,
  CardSoft,
  CardSwiss,
  IconButtonPlayful,
  IconButtonSoft,
  IconButtonSwiss,
  MediaBlock,
  ProjectCardPlayful,
  ProjectCardSoft,
  ProjectCardSwiss,
  QuoteBlock,
  StackCardPlayful,
  StackCardSoft,
  StackCardSwiss,
} from "bauhaus-react";
import type { SingleLook } from "../../look/LookContext";
import { DEMO_CUTOUT, DEMO_IMAGE, cap, flag, imports, nativeImports, rnImports, skins, text, type AnyComponent } from "./helpers";
import type { DocEntry } from "./types";

const AUDIO = `${import.meta.env.BASE_URL}demo-tune.wav`;

const ICON_BUTTON: Record<SingleLook, AnyComponent> = { playful: IconButtonPlayful, swiss: IconButtonSwiss, soft: IconButtonSoft };

export const MEDIA: DocEntry[] = [
  {
    slug: "audio-player",
    title: "AudioPlayer",
    group: "Media & cards",
    purpose: "A native audio element with a play button, a seek slider and the elapsed time.",
    principles: ["p2", "p10"],
    looks: skins(
      "AudioPlayer",
      { playful: AudioPlayerPlayful, swiss: AudioPlayerSwiss, soft: AudioPlayerSoft },
      (C, v) => <C src={AUDIO} title={text(v, "title")} className="w-full" />,
      (n) => `${imports(n)}\n\n<${n} src="/audio/demo.mp3" title="Demo track" />`,
      // Native has no audio engine: the player shows and drives the state of your audio library.
      (n) =>
        `${nativeImports(n)}\n\n// status and player come from your audio library, e.g. expo-audio\n<${n}\n  src="https://example.com/demo.mp3"\n  title="Demo track"\n  playing={status.playing}\n  currentTime={status.currentTime}\n  duration={status.duration}\n  onPlayingChange={(play) => (play ? player.play() : player.pause())}\n  onSeek={(seconds) => player.seekTo(seconds)}\n/>`,
    ),
    controls: [{ prop: "title", kind: "text", initial: "Demo track" }],
    dos: ["Always give it a title: it names the play button.", "Pass a captions track as children when the audio has speech.", "Soft: pass renderTime to restyle the elapsed and total time; the default is a large numeral."],
    donts: ["Do not autoplay."],
    a11y: ["The seek control is a slider with arrow-key support.", "Play and pause are one button whose name changes with the state."],
    native: {
      purpose: "The controls of an audio player: a play button, a seek slider and the elapsed time. Drive it from your audio library.",
      dos: ["Always give it a title: it names the play button.", "Pass playing, currentTime and duration from your audio library's status, and handle onPlayingChange and onSeek; src and children have no effect on native.", "Soft: pass renderTime to restyle the elapsed and total time; the default is a large numeral."],
      a11y: ["The seek control is one adjustable element: swipe up or down to seek by 5 seconds.", "Play and pause are one button whose name changes with the state."],
    },
  },
  {
    slug: "card",
    title: "Card",
    group: "Media & cards",
    purpose: "A content panel with optional header and footer. With href the whole card becomes one link.",
    principles: ["p8", "p9"],
    looks: skins(
      "Card",
      { playful: CardPlayful, swiss: CardSwiss, soft: CardSoft },
      (C, v) => (
        <C header={text(v, "header")} footer={flag(v, "footer") ? "Updated today" : undefined} className="w-full max-w-sm">
          <p>Notes on grids, type and colour fields.</p>
        </C>
      ),
      (n) => `${imports(n)}\n\n<${n} header="Notes" footer="Updated today">\n  <p>Notes on grids, type and colour fields.</p>\n</${n}>`,
      (n) => `${nativeImports(n)}\n${rnImports("Text")}\n\n<${n} header="Notes" footer="Updated today">\n  <Text>Notes on grids, type and colour fields.</Text>\n</${n}>`,
    ),
    controls: [
      { prop: "header", kind: "text", initial: "Notes" },
      { prop: "footer", kind: "boolean", initial: true },
    ],
    dos: ["Use href for a card that is one big link; avoid links inside it then."],
    donts: ["Do not nest cards."],
    a11y: ["An article element, or one anchor when it has href.", "Link cards show a focus ring around the whole card."],
    native: {
      dos: ["Use href or onPress for a card that is one big pressable; avoid pressables inside it then."],
      a11y: ["A plain view, or one pressable with the link role when it has href or onPress.", "Pressing a link card shows the look's pressed colours."],
    },
  },
  {
    slug: "stack-card",
    title: "StackCard",
    group: "Media & cards",
    purpose: "A list-item card with a coloured spine and an optional trailing action.",
    principles: ["p5", "p8"],
    looks: skins(
      "StackCard",
      { playful: StackCardPlayful, swiss: StackCardSwiss, soft: StackCardSoft },
      (C, v, look) => {
        const IconButton = ICON_BUTTON[look];
        return (
          <C action={flag(v, "action") ? <IconButton aria-label="Add" size="sm">+</IconButton> : undefined} className="w-full max-w-sm">
            {text(v, "text")}
          </C>
        );
      },
      (n, look) => {
        const iconButton = `IconButton${cap(look)}`;
        return `${imports(n, iconButton)}\n\n<${n} action={<${iconButton} aria-label="Add" size="sm">+</${iconButton}>}>Install the package</${n}>`;
      },
    ),
    controls: [
      { prop: "text", kind: "text", initial: "Install the package" },
      { prop: "action", kind: "boolean", initial: true },
    ],
    dos: ["Stack them in a list to build a booking or order summary.", "Swiss: set accent on at most one card per view to draw its spine in the accent colour; the default spine is ink."],
    donts: ["Do not rely on the spine colour alone to carry meaning."],
    a11y: ["The spine is decorative. A trailing action must be a real button with a name."],
  },
  {
    slug: "project-card",
    title: "ProjectCard",
    group: "Media & cards",
    purpose: "A link card for one destination: a giant initial, a title, a short description and a tag.",
    principles: ["p4", "p6"],
    looks: skins(
      "ProjectCard",
      { playful: ProjectCardPlayful, swiss: ProjectCardSwiss, soft: ProjectCardSoft },
      (C, v, look) => (
        <C
          href="#"
          initial={text(v, "title").slice(0, 1).toUpperCase() || "C"}
          title={text(v, "title")}
          description="Buttons, forms and charts in three looks."
          tag={{ label: "Web" }}
          headingLevel={3}
          {...(look === "playful" ? { tone: v.tone } : {})}
          className="w-full max-w-xs"
        />
      ),
      (n, look) =>
        `${imports(n)}\n\n<${n} href="/components" initial="C" title="Components" description="Buttons, forms and charts in three looks." tag={{ label: "Web" }}${look === "playful" ? ' tone="red"' : ""} />`,
      (n, look) =>
        `${nativeImports(n)}\n\n<${n} onPress={openComponents} initial="C" title="Components" description="Buttons, forms and charts in three looks." tag={{ label: "Native" }}${look === "playful" ? ' tone="red"' : ""} />`,
    ),
    controls: [
      { prop: "title", kind: "text", initial: "Components" },
      { prop: "tone", kind: "select", options: ["red", "blue", "yellow"], initial: "red" },
    ],
    dos: ["Set headingLevel so the title fits the page outline."],
    donts: ["Do not use a long title: the card is built for one or two words."],
    a11y: ["The whole card is one link named by its title.", "The giant initial is decorative and hidden from assistive tech."],
    native: {
      dos: ["Keep the title short; headingLevel has no effect on native, where there are no heading levels."],
      a11y: ["The whole card is one pressable named by its title.", "The giant initial is decorative and hidden from screen readers."],
    },
  },
  {
    slug: "avatar",
    title: "Avatar",
    group: "Media & cards",
    purpose: "A circular portrait, optionally with concentric rings behind it.",
    principles: ["p4", "p10"],
    agnostic: {
      exportNames: ["Avatar"],
      demo: (v) => (
        <Avatar
          src={DEMO_IMAGE}
          alt="Avatar made of a circle, a square and a triangle"
          rings={Number(text(v, "rings")) as 0 | 1 | 2 | 3}
          size={text(v, "size") as "sm" | "md" | "lg"}
        />
      ),
      snippet: `${imports("Avatar")}\n\n<Avatar src="/img/avatar.jpg" alt="Profile picture" rings={2} size="lg" />`,
      nativeSnippet: `${nativeImports("Avatar")}\n\n<Avatar src="https://example.com/avatar.jpg" alt="Profile picture" rings={2} size="lg" />`,
    },
    controls: [
      { prop: "rings", kind: "select", options: ["0", "1", "2", "3"], initial: "2" },
      { prop: "size", kind: "select", options: ["sm", "md", "lg"], initial: "md" },
    ],
    dos: ["Describe the person in alt, or pass an empty alt if the name is next to it."],
    donts: ["Do not crop faces to fit: the circle is the crop."],
    a11y: ["alt is required by the type."],
    native: {
      a11y: ["alt is required by the type and becomes the image's accessibility label; an empty alt hides it from screen readers."],
    },
  },
  {
    slug: "media-block",
    title: "MediaBlock",
    group: "Media & cards",
    purpose: "A black-and-white image placed over a flat colour block.",
    principles: ["p7", "p5"],
    agnostic: {
      exportNames: ["MediaBlock"],
      demo: (v) => (
        <MediaBlock src={DEMO_CUTOUT} alt="A composition of a circle, a square and a triangle" color={text(v, "color") as "red" | "blue" | "yellow"} className="w-56" />
      ),
      snippet: `${imports("MediaBlock")}\n\n<MediaBlock src="/img/building-cutout.png" alt="The Dessau building" color="blue" />`,
      nativeSnippet: `${nativeImports("MediaBlock")}\n\n<MediaBlock src="https://example.com/building-cutout.png" alt="The Dessau building" color="blue" />`,
    },
    controls: [{ prop: "color", kind: "select", options: ["blue", "red", "yellow"], initial: "blue" }],
    dos: ["Use a cut-out photo with a transparent background: the image covers the colour block, so the colour shows only through transparent areas."],
    donts: ["Do not put text over the image."],
    a11y: ["alt is required."],
    native: {
      a11y: ["alt is required and becomes the image's accessibility label; an empty alt hides it.", "The image is greyscale on Android 12 and later; on iOS it stays in colour."],
    },
  },
  {
    slug: "quote-block",
    title: "QuoteBlock",
    group: "Media & cards",
    purpose: "A quotation with an oversized, faded quote mark and an optional source.",
    principles: ["p6", "p9"],
    agnostic: {
      exportNames: ["QuoteBlock"],
      demo: (v) => (
        <QuoteBlock cite={flag(v, "cite") ? "Walter Gropius" : undefined} className="w-full max-w-lg">
          {text(v, "quote")}
        </QuoteBlock>
      ),
      snippet: `${imports("QuoteBlock")}\n\n<QuoteBlock cite="Walter Gropius">Art and technology, a new unity.</QuoteBlock>`,
    },
    controls: [
      { prop: "quote", kind: "text", initial: "Art and technology, a new unity." },
      { prop: "cite", kind: "boolean", initial: true },
    ],
    dos: ["Attribute every quote."],
    donts: ["Do not use it for long passages."],
    a11y: ["A blockquote with a cite footer. The quote mark is decorative."],
    native: {
      a11y: ["The quote is read before its source. The quote mark is decorative."],
    },
  },
];
