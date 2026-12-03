import {
  CardPlayful,
  CardSoft,
  CardSwiss,
  ProjectCardPlayful,
  ProjectCardSoft,
  ProjectCardSwiss,
  StackCardPlayful,
  StackCardSoft,
  StackCardSwiss,
  IconButtonPlayful,
  IconButtonSoft,
  IconButtonSwiss,
  MediaBlock,
} from "bauhaus-react-native";
import { Text } from "react-native";
import { PLACEHOLDER_IMAGE, Stack } from "./shared";

const FILLS = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"] as const;
const TONES = ["red", "yellow", "blue", "neutral"] as const;

/** Card, ProjectCard and StackCard in every look, with and without optional slots. */
export function CardsScreen() {
  return (
    <>
      <Stack title="Card">
        <CardPlayful header={<Text>Header</Text>} footer={<Text>Footer</Text>}>
          <Text>Playful card</Text>
        </CardPlayful>
        <CardPlayful href="https://example.com" accessibilityLabel="Linked playful card">
          <Text>Playful linked</Text>
        </CardPlayful>
        <CardSoft header={<Text>Header</Text>} footer={<Text>Footer</Text>}>
          <Text>Soft card</Text>
        </CardSoft>
        <CardSoft href="https://example.com" accessibilityLabel="Linked soft card">
          <Text>Soft linked</Text>
        </CardSoft>
        <CardSwiss header={<Text>Header</Text>} footer={<Text>Footer</Text>}>
          <Text>Swiss card</Text>
        </CardSwiss>
        <CardSwiss href="https://example.com" accessibilityLabel="Linked swiss card">
          <Text>Swiss linked</Text>
        </CardSwiss>
      </Stack>

      <Stack title="ProjectCard Playful">
        {FILLS.map((color) => (
          <ProjectCardPlayful
            key={color}
            href="https://example.com"
            initial={color[0]!.toUpperCase()}
            title={`Project ${color}`}
            description="Short description of the project."
            color={color}
            tag={{ label: "Tag" }}
            media={<MediaBlock src={PLACEHOLDER_IMAGE} alt="" />}
          />
        ))}
        <ProjectCardPlayful href="https://example.com" initial="M" title="Minimal" />
      </Stack>
      <Stack title="ProjectCard Soft">
        {TONES.map((tone) => (
          <ProjectCardSoft
            key={tone}
            href="https://example.com"
            initial={tone[0]!.toUpperCase()}
            title={`Project ${tone}`}
            description="Short description of the project."
            tone={tone}
            tag={{ label: "Tag", tone }}
            media={<MediaBlock src={PLACEHOLDER_IMAGE} alt="" />}
          />
        ))}
        <ProjectCardSoft href="https://example.com" initial="M" title="Minimal" />
      </Stack>
      <Stack title="ProjectCard Swiss">
        <ProjectCardSwiss
          href="https://example.com"
          initial="S"
          title="Project swiss"
          description="Short description of the project."
          tag={{ label: "Tag" }}
          media={<MediaBlock src={PLACEHOLDER_IMAGE} alt="" />}
        />
        <ProjectCardSwiss href="https://example.com" initial="M" title="Minimal" />
      </Stack>

      <Stack title="StackCard Playful">
        {FILLS.map((color) => (
          <StackCardPlayful key={color} color={color} action={<IconButtonPlayful aria-label={`Add ${color}`}>+</IconButtonPlayful>}>
            <Text>{color}</Text>
          </StackCardPlayful>
        ))}
        <StackCardPlayful>
          <Text>No action</Text>
        </StackCardPlayful>
      </Stack>
      <Stack title="StackCard Soft">
        {TONES.map((tone) => (
          <StackCardSoft key={tone} tone={tone} action={<IconButtonSoft aria-label={`Add ${tone}`}>+</IconButtonSoft>}>
            <Text>{tone}</Text>
          </StackCardSoft>
        ))}
        <StackCardSoft>
          <Text>No action</Text>
        </StackCardSoft>
      </Stack>
      <Stack title="StackCard Swiss">
        <StackCardSwiss action={<IconButtonSwiss aria-label="Add">+</IconButtonSwiss>}>
          <Text>With action</Text>
        </StackCardSwiss>
        <StackCardSwiss>
          <Text>No action</Text>
        </StackCardSwiss>
      </Stack>
    </>
  );
}
