import {
  ArrowLink,
  ButtonPlayful,
  ButtonSoft,
  ButtonSwiss,
  ChipPlayful,
  ChipSoft,
  ChipSwiss,
  IconButtonPlayful,
  IconButtonSoft,
  IconButtonSwiss,
  TagPlayful,
  TagSoft,
  TagSwiss,
  TextLinkPlayful,
  TextLinkSoft,
  TextLinkSwiss,
} from "bauhaus-react-native";
import { Section } from "./shared";

const VARIANTS = ["solid", "outline", "color"] as const;
const ICON_VARIANTS = ["solid", "outline"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const FILLS = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"] as const;
const TONES = ["red", "yellow", "blue", "neutral"] as const;
const ARROWS = [undefined, "right", "up-right", "down"] as const;
const DIRECTIONS = ["right", "up-right"] as const;
const ARROW_SIZES = ["sm", "md", "lg", "hero"] as const;

/** Button, IconButton, Tag, Chip, TextLink and ArrowLink in every look and variant. */
export function ControlsScreen() {
  return (
    <>
      <Section title="Button Playful">
        {VARIANTS.map((variant) => (
          <ButtonPlayful key={variant} variant={variant} color="blue">
            {variant}
          </ButtonPlayful>
        ))}
        {SIZES.map((size) => (
          <ButtonPlayful key={size} size={size}>
            {size}
          </ButtonPlayful>
        ))}
        <ButtonPlayful disabled>disabled</ButtonPlayful>
      </Section>
      <Section title="Button Soft">
        {VARIANTS.map((variant) => (
          <ButtonSoft key={variant} variant={variant} tone="blue">
            {variant}
          </ButtonSoft>
        ))}
        {SIZES.map((size) => (
          <ButtonSoft key={size} size={size}>
            {size}
          </ButtonSoft>
        ))}
        <ButtonSoft disabled>disabled</ButtonSoft>
      </Section>
      <Section title="Button Swiss">
        {VARIANTS.map((variant) => (
          <ButtonSwiss key={variant} variant={variant}>
            {variant}
          </ButtonSwiss>
        ))}
        {SIZES.map((size) => (
          <ButtonSwiss key={size} size={size}>
            {size}
          </ButtonSwiss>
        ))}
        <ButtonSwiss disabled>disabled</ButtonSwiss>
      </Section>

      <Section title="IconButton Playful">
        {ICON_VARIANTS.flatMap((variant) =>
          SIZES.map((size) => (
            <IconButtonPlayful key={`${variant}-${size}`} aria-label={`${variant} ${size}`} variant={variant} size={size}>
              +
            </IconButtonPlayful>
          )),
        )}
        <IconButtonPlayful aria-label="disabled" disabled>
          +
        </IconButtonPlayful>
      </Section>
      <Section title="IconButton Soft">
        {ICON_VARIANTS.flatMap((variant) =>
          SIZES.map((size) => (
            <IconButtonSoft key={`${variant}-${size}`} aria-label={`${variant} ${size}`} variant={variant} size={size}>
              +
            </IconButtonSoft>
          )),
        )}
        <IconButtonSoft aria-label="disabled" disabled>
          +
        </IconButtonSoft>
      </Section>
      <Section title="IconButton Swiss">
        {ICON_VARIANTS.flatMap((variant) =>
          SIZES.map((size) => (
            <IconButtonSwiss key={`${variant}-${size}`} aria-label={`${variant} ${size}`} variant={variant} size={size}>
              +
            </IconButtonSwiss>
          )),
        )}
        <IconButtonSwiss aria-label="disabled" disabled>
          +
        </IconButtonSwiss>
      </Section>

      <Section title="Tag Playful">
        {FILLS.map((color) => (
          <TagPlayful key={color} color={color}>
            {color}
          </TagPlayful>
        ))}
      </Section>
      <Section title="Tag Soft">
        {TONES.map((tone) => (
          <TagSoft key={tone} tone={tone}>
            {tone}
          </TagSoft>
        ))}
      </Section>
      <Section title="Tag Swiss">
        <TagSwiss>label</TagSwiss>
      </Section>

      <Section title="Chip">
        <ChipPlayful icon="*">Playful</ChipPlayful>
        <ChipPlayful>Playful</ChipPlayful>
        <ChipSoft icon="*">Soft</ChipSoft>
        <ChipSoft>Soft</ChipSoft>
        <ChipSwiss icon="*">Swiss</ChipSwiss>
        <ChipSwiss>Swiss</ChipSwiss>
      </Section>

      <Section title="TextLink Playful">
        {ARROWS.map((arrow) => (
          <TextLinkPlayful key={arrow ?? "none"} href="https://example.com" arrow={arrow}>
            {arrow ?? "no arrow"}
          </TextLinkPlayful>
        ))}
      </Section>
      <Section title="TextLink Soft">
        {ARROWS.map((arrow) => (
          <TextLinkSoft key={arrow ?? "none"} href="https://example.com" arrow={arrow}>
            {arrow ?? "no arrow"}
          </TextLinkSoft>
        ))}
      </Section>
      <Section title="TextLink Swiss">
        {ARROWS.map((arrow) => (
          <TextLinkSwiss key={arrow ?? "none"} href="https://example.com" arrow={arrow}>
            {arrow ?? "no arrow"}
          </TextLinkSwiss>
        ))}
      </Section>

      <Section title="ArrowLink">
        {DIRECTIONS.flatMap((direction) =>
          ARROW_SIZES.map((size) => (
            <ArrowLink key={`${direction}-${size}`} href="https://example.com" direction={direction} size={size}>
              {direction} {size}
            </ArrowLink>
          )),
        )}
      </Section>
    </>
  );
}
