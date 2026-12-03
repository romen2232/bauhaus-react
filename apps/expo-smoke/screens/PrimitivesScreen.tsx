import {
  Avatar,
  BigNumber,
  Container,
  DisplayHeading,
  Grid,
  HighlightText,
  IndexCounter,
  MediaBlock,
  NumberStepper,
  ProgressRule,
  QuoteBlock,
  RuledList,
  SectionLabel,
  StatColumns,
  Stepper,
  Timeline,
  Wordmark,
} from "bauhaus-react-native";
import { Text } from "react-native";
import { PLACEHOLDER_IMAGE, Section, Stack } from "./shared";

const HEADING_SIZES = ["xl", "2xl", "3xl", "4xl"] as const;
const NUMBER_COLORS = ["ink", "red", "blue"] as const;
const AVATAR_SIZES = ["sm", "md", "lg"] as const;
const RINGS = [0, 1, 2, 3] as const;
const GRID_COLS = [1, 2, 3, 4] as const;
const FILLS = ["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"] as const;

/** All 18 primitives with their variants. */
export function PrimitivesScreen() {
  return (
    <>
      <Stack title="DisplayHeading">
        {HEADING_SIZES.map((size) => (
          <DisplayHeading key={size} size={size}>
            {size}
          </DisplayHeading>
        ))}
        <DisplayHeading echo>echo</DisplayHeading>
      </Stack>
      <Stack title="HighlightText">
        <HighlightText>
          Plain text with a <HighlightText.Mark>highlighted mark</HighlightText.Mark> inside.
        </HighlightText>
      </Stack>
      <Stack title="SectionLabel">
        <SectionLabel marker="P">Projects</SectionLabel>
      </Stack>
      <Stack title="QuoteBlock">
        <QuoteBlock cite="Anonymous">A quote that stands on its own.</QuoteBlock>
        <QuoteBlock>No citation.</QuoteBlock>
      </Stack>
      <Stack title="BigNumber">
        {NUMBER_COLORS.map((color) => (
          <BigNumber key={color} value="42" label="Label" caption="Caption" color={color} />
        ))}
        <BigNumber value="7" />
      </Stack>
      <Stack title="IndexCounter">
        <IndexCounter current={3} total={12} />
        <IndexCounter current={3} total={12} pad={3} />
        <IndexCounter current={3} />
      </Stack>
      <Stack title="NumberStepper">
        <NumberStepper value={3} />
        <NumberStepper value={3} ahead={2} />
        <NumberStepper value={3} ahead={2} pad={3} />
      </Stack>
      <Stack title="Wordmark">
        <Wordmark>bauhaus</Wordmark>
      </Stack>
      <Stack title="Container">
        <Container>
          <Text>Inside a container</Text>
        </Container>
      </Stack>
      <Stack title="Grid">
        {GRID_COLS.map((cols) => (
          <Grid key={cols} cols={cols} gap="md">
            {["a", "b", "c", "d"].map((cell) => (
              <Text key={cell}>{`${cols} cols ${cell}`}</Text>
            ))}
          </Grid>
        ))}
        <Grid cols={2} ruled>
          {["a", "b", "c", "d"].map((cell) => (
            <Text key={cell}>{`ruled ${cell}`}</Text>
          ))}
        </Grid>
      </Stack>
      <Stack title="RuledList">
        <RuledList
          items={[
            { content: <Text>Offset 0</Text> },
            { content: <Text>Offset 1</Text>, offset: 1 },
            { content: <Text>Offset 2</Text>, offset: 2 },
            { content: <Text>Offset 3</Text>, offset: 3 },
          ]}
        />
      </Stack>
      <Stack title="StatColumns">
        <StatColumns
          items={[
            { label: "Founded", value: "1919" },
            { label: "Team", value: "12", title: "People", list: [<Text key="a">Design</Text>, <Text key="b">Code</Text>] },
          ]}
        />
      </Stack>
      <Stack title="Timeline">
        <Timeline
          items={[
            { year: "1919", content: <Text>Founded</Text> },
            { year: "1925", content: <Text>Moved to Dessau</Text> },
          ]}
        />
      </Stack>
      <Stack title="Stepper">
        <Stepper steps={[{ label: "One" }, { label: "Two", color: "blue" }, { label: "Three", color: "red" }]} current={1} />
      </Stack>
      <Stack title="ProgressRule">
        <ProgressRule value={0} label="Empty" />
        <ProgressRule value={0.5} label="Half" color="blue" />
        <ProgressRule value={1} label="Full" color="red" />
        {FILLS.map((color) => (
          <ProgressRule key={color} value={0.6} color={color} />
        ))}
      </Stack>
      <Section title="Avatar">
        {AVATAR_SIZES.map((size) => (
          <Avatar key={size} src={PLACEHOLDER_IMAGE} alt={`Avatar ${size}`} size={size} />
        ))}
        {RINGS.map((rings) => (
          <Avatar key={rings} src={PLACEHOLDER_IMAGE} alt={`${rings} rings`} rings={rings} />
        ))}
      </Section>
      <Stack title="MediaBlock">
        <MediaBlock src={PLACEHOLDER_IMAGE} alt="Media" />
        <MediaBlock src={PLACEHOLDER_IMAGE} alt="Media red" color="red" />
      </Stack>
    </>
  );
}
