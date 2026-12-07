import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { svgColor, svgProps } from "../../test/svg-props";
import { ButtonPlayful } from "./ButtonPlayful/ButtonPlayful";
import { CheckboxPlayful } from "./CheckboxPlayful/CheckboxPlayful";
import { DonutChartPlayful } from "./DonutChartPlayful/DonutChartPlayful";
import { LineChartPlayful } from "./LineChartPlayful/LineChartPlayful";
import { ProjectCardPlayful } from "./ProjectCardPlayful/ProjectCardPlayful";
import { RadioGroupPlayful } from "./RadioGroupPlayful/RadioGroupPlayful";
import { SparklinePlayful } from "./SparklinePlayful/SparklinePlayful";
import { StackCardPlayful } from "./StackCardPlayful/StackCardPlayful";
import { SwitchPlayful } from "./SwitchPlayful/SwitchPlayful";
import { TagPlayful } from "./TagPlayful/TagPlayful";
import { BarChartPlayful } from "./BarChartPlayful/BarChartPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);
const data = [3, 5, 2].map((value, i) => ({ label: `P${i + 1}`, value }));
const series = (ids: string[]) => ids.map((id) => ({ id, label: id, data }));

// Type-level guard (checked by `pnpm typecheck`): `color` was renamed to `tone` in 1.0 and `colors` to `tones`.
// Each @ts-expect-error fails the typecheck if the line compiles.
it("rejects the old `color` and `colors` props at compile time", () => {
  const nodes = [
    // @ts-expect-error renamed to `tone`
    <ButtonPlayful color="red">Go</ButtonPlayful>,
    // @ts-expect-error renamed to `tone`
    <TagPlayful color="red">Tag</TagPlayful>,
    // @ts-expect-error renamed to `tone`
    <StackCardPlayful color="red">Card</StackCardPlayful>,
    // @ts-expect-error renamed to `tone`
    <ProjectCardPlayful href="/x" initial="A" title="A" color="red" />,
    // @ts-expect-error renamed to `tone`
    <ProjectCardPlayful href="/x" initial="A" title="A" tag={{ label: "New", color: "red" }} />,
    // @ts-expect-error renamed to `tone`
    <SparklinePlayful title="T" data={data} color="red" />,
    // @ts-expect-error renamed to `tone`
    <SwitchPlayful label="A" color="red" />,
    // @ts-expect-error renamed to `tone`
    <CheckboxPlayful label="A" color="red" />,
    // @ts-expect-error renamed to `tone`
    <RadioGroupPlayful label="A" options={[]} color="red" />,
    // @ts-expect-error renamed to `tones`
    <BarChartPlayful title="T" data={data} colors={["red"]} />,
    // @ts-expect-error renamed to `tones`
    <LineChartPlayful title="T" data={data} colors={["red"]} />,
    // @ts-expect-error renamed to `tones`
    <DonutChartPlayful title="T" data={data} colors={["red"]} />,
  ];
  expect(nodes).toHaveLength(12);
});

describe("the tone prop selects the token colour", () => {
  it("ButtonPlayful fills the color variant", async () => {
    await render(<ButtonPlayful variant="color" tone="navy" testID="b">Go</ButtonPlayful>);
    expect(flat("b").backgroundColor).toBe(color.navy);
  });
  it("StackCardPlayful draws the spine", async () => {
    await render(<StackCardPlayful tone="pink" testID="s">Card</StackCardPlayful>);
    expect(flat("s-spine").backgroundColor).toBe(color.pink);
  });
  it("ProjectCardPlayful fills the card yellow by default and takes tone and tag.tone", async () => {
    const { rerender } = await render(<ProjectCardPlayful href="/x" initial="A" title="Alpha" testID="p" />);
    expect(flat("p").backgroundColor).toBe(color.yellow);
    await rerender(<ProjectCardPlayful href="/x" initial="A" title="Alpha" tone="sky" tag={{ label: "New", tone: "navy" }} testID="p" />);
    expect(flat("p").backgroundColor).toBe(color.sky);
    expect(flat("p-tag").backgroundColor).toBe(color.navy);
  });
  it("RadioGroupPlayful fills the selected circle", async () => {
    await render(<RadioGroupPlayful label="Via" options={[{ value: "a", label: "A" }]} defaultValue="a" tone="orange" testID="rg" />);
    expect(flat("rg-circle-a").backgroundColor).toBe(color.orange);
  });
  it("LineChartPlayful cycles series tones and DonutChartPlayful slice tones", async () => {
    await render(<LineChartPlayful testID="l" title="T" series={series(["A", "B"])} tones={["navy", "pink"]} />);
    expect(svgProps("l-line-0").stroke).toEqual(svgColor(color.navy));
    expect(svgProps("l-line-1").stroke).toEqual(svgColor(color.pink));
    await screen.unmount();
    await render(<DonutChartPlayful testID="d" title="T" data={data} tones={["navy", "pink"]} />);
    expect(svgProps("d-slice-0").fill).toEqual(svgColor(color.navy));
    expect(svgProps("d-slice-1").fill).toEqual(svgColor(color.pink));
  });
});
