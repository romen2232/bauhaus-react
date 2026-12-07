import { ButtonPlayful } from "./ButtonPlayful/ButtonPlayful";
import { CheckboxPlayful } from "./CheckboxPlayful/CheckboxPlayful";
import { ProjectCardPlayful } from "./ProjectCardPlayful/ProjectCardPlayful";
import { RadioGroupPlayful } from "./RadioGroupPlayful/RadioGroupPlayful";
import { SparklinePlayful } from "./SparklinePlayful/SparklinePlayful";
import { StackCardPlayful } from "./StackCardPlayful/StackCardPlayful";
import { SwitchPlayful } from "./SwitchPlayful/SwitchPlayful";
import { TagPlayful } from "./TagPlayful/TagPlayful";

// Type-level guard (checked by `pnpm typecheck`): `color` was renamed to `tone` in 1.0 and must not
// fall through to the DOM `color` attribute. Each @ts-expect-error fails the typecheck if the line compiles.
it("rejects the old `color` prop at compile time", () => {
  const nodes = [
    // @ts-expect-error renamed to `tone`
    <ButtonPlayful color="red">Go</ButtonPlayful>,
    // @ts-expect-error renamed to `tone`
    <ButtonPlayful href="/x" color="red">Go</ButtonPlayful>,
    // @ts-expect-error renamed to `tone`
    <TagPlayful color="red">Tag</TagPlayful>,
    // @ts-expect-error renamed to `tone`
    <StackCardPlayful color="red">Card</StackCardPlayful>,
    // @ts-expect-error renamed to `tone`
    <ProjectCardPlayful href="/x" initial="A" title="A" color="red" />,
    // @ts-expect-error renamed to `tone`
    <ProjectCardPlayful href="/x" initial="A" title="A" tag={{ label: "New", color: "red" }} />,
    // @ts-expect-error renamed to `tone`
    <SparklinePlayful title="T" data={[]} color="red" />,
    // @ts-expect-error renamed to `tone`
    <SwitchPlayful label="A" color="red" />,
    // @ts-expect-error renamed to `tone`
    <CheckboxPlayful label="A" color="red" />,
    // @ts-expect-error renamed to `tone`
    <RadioGroupPlayful label="A" options={[]} color="red" />,
  ];
  expect(nodes).toHaveLength(10);
});
