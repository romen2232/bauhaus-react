import { ClientOnlyProps } from "./client-only-props";
import {
  Container,
  Grid,
  DisplayHeading,
  HighlightText,
  ArrowLink,
  IndexCounter,
  SectionLabel,
  BigNumber,
  NumberStepper,
  StatColumns,
  ProgressRule,
  RuledList,
  Timeline,
  Stepper,
  Avatar,
  MediaBlock,
  QuoteBlock,
  Wordmark,
  ButtonPlayful,
  IconButtonPlayful,
  TagPlayful,
  TextLinkPlayful,
  ChipPlayful,
  CardPlayful,
  StackCardPlayful,
  ProjectCardPlayful,
  TopBarPlayful,
  FooterPlayful,
  BottomNavPlayful,
  MenuOverlayPlayful,
  CarouselPlayful,
  TabsPlayful,
  AudioPlayerPlayful,
  TextFieldPlayful,
  TextAreaPlayful,
  CheckboxPlayful,
  SwitchPlayful,
  RadioGroupPlayful,
  SelectPlayful,
  BarChartPlayful,
  LineChartPlayful,
  DonutChartPlayful,
  SparklinePlayful,
  ModalPlayful,
  ToastRegionPlayful,
  ButtonSoft,
  IconButtonSoft,
  TagSoft,
  TextLinkSoft,
  ChipSoft,
  CardSoft,
  StackCardSoft,
  ProjectCardSoft,
  TopBarSoft,
  FooterSoft,
  BottomNavSoft,
  MenuOverlaySoft,
  CarouselSoft,
  TabsSoft,
  AudioPlayerSoft,
  TextFieldSoft,
  TextAreaSoft,
  CheckboxSoft,
  SwitchSoft,
  RadioGroupSoft,
  SelectSoft,
  BarChartSoft,
  LineChartSoft,
  DonutChartSoft,
  SparklineSoft,
  ModalSoft,
  ToastRegionSoft,
  ButtonSwiss,
  IconButtonSwiss,
  TagSwiss,
  TextLinkSwiss,
  ChipSwiss,
  CardSwiss,
  StackCardSwiss,
  ProjectCardSwiss,
  TopBarSwiss,
  FooterSwiss,
  BottomNavSwiss,
  MenuOverlaySwiss,
  CarouselSwiss,
  TabsSwiss,
  AudioPlayerSwiss,
  TextFieldSwiss,
  TextAreaSwiss,
  CheckboxSwiss,
  SwitchSwiss,
  RadioGroupSwiss,
  SelectSwiss,
  BarChartSwiss,
  LineChartSwiss,
  DonutChartSwiss,
  SparklineSwiss,
  ModalSwiss,
  ToastRegionSwiss,
  Shape,
  ShapeMosaic,
  Stamp,
  Pattern,
  Ribbon,
  SkewBar,
  KineticRule,
  Composition,
} from "bauhaus-react";

const chartData = [
  { label: "A", value: 3 },
  { label: "B", value: 5 },
];

// Server component: no "use client". Importing it renders every web export on the server.
export default function Page() {
  return (
    <main>
      <Container>container</Container>
      <Grid cols={2}><span>a</span><span>b</span></Grid>
      <DisplayHeading>Heading</DisplayHeading>
      <HighlightText>Text <HighlightText.Mark>mark</HighlightText.Mark></HighlightText>
      <ArrowLink href="#">Link</ArrowLink>
      <IndexCounter current={1} total={3} />
      <SectionLabel marker="A">Label</SectionLabel>
      <BigNumber value="23" label="Lorem" />
      <NumberStepper value={7} />
      <StatColumns items={[{ label: "Lorem", value: "1" }]} />
      <ProgressRule value={0.5} label="Progress" />
      <RuledList items={[{ content: "One" }, { content: "Two" }]} />
      <Timeline items={[{ year: "1919", content: "Lorem" }]} />
      <Stepper steps={[{ label: "One" }, { label: "Two" }]} current={0} />
      <Avatar alt="" />
      <MediaBlock src="/x.png" alt="Lorem" />
      <QuoteBlock cite="Ipsum">Lorem</QuoteBlock>
      <Wordmark>Bauhaus</Wordmark>
      <ButtonPlayful>Button</ButtonPlayful>
      <IconButtonPlayful aria-label="Add">+</IconButtonPlayful>
      <TagPlayful>Tag</TagPlayful>
      <TextLinkPlayful href="#">Link</TextLinkPlayful>
      <ChipPlayful>Chip</ChipPlayful>
      <CardPlayful>Card</CardPlayful>
      <StackCardPlayful>Stack</StackCardPlayful>
      <ProjectCardPlayful href="#" initial="A" title="Alpha" />
      <TopBarPlayful brand="Brand" />
      <FooterPlayful columns={["One", "Two"]} />
      <BottomNavPlayful label="Main" items={[{ href: "#", label: "Home", icon: "■", current: true }]} />
      <MenuOverlayPlayful triggerLabel="Menu" title="Site menu" links={[{ href: "#", label: "Home" }]} />
      <CarouselPlayful label="Slides"><div>1</div><div>2</div></CarouselPlayful>
      <TabsPlayful label="Sections" items={[{ id: "a", title: "A", content: "Lorem" }]} />
      <AudioPlayerPlayful src="" title="Lorem" />
      <TextFieldPlayful label="Name" />
      <TextAreaPlayful label="Notes" />
      <CheckboxPlayful label="Terms" />
      <SwitchPlayful label="Alerts" />
      <RadioGroupPlayful label="Pick" options={[{ value: "a", label: "A" }]} />
      <SelectPlayful label="Fruit" items={[{ id: "a", label: "Apple" }]} />
      <BarChartPlayful title="Bars" data={chartData} />
      <LineChartPlayful title="Line" data={chartData} />
      <DonutChartPlayful title="Donut" data={chartData} />
      <SparklinePlayful title="Spark" data={chartData} />
      <ModalPlayful title="Edit" trigger={<ButtonPlayful>Open</ButtonPlayful>}>Body</ModalPlayful>
      <ToastRegionPlayful />
      <ButtonSoft>Button</ButtonSoft>
      <IconButtonSoft aria-label="Add">+</IconButtonSoft>
      <TagSoft>Tag</TagSoft>
      <TextLinkSoft href="#">Link</TextLinkSoft>
      <ChipSoft>Chip</ChipSoft>
      <CardSoft>Card</CardSoft>
      <StackCardSoft>Stack</StackCardSoft>
      <ProjectCardSoft href="#" initial="A" title="Alpha" />
      <TopBarSoft brand="Brand" />
      <FooterSoft columns={["One", "Two"]} />
      <BottomNavSoft label="Main" items={[{ href: "#", label: "Home", icon: "■", current: true }]} />
      <MenuOverlaySoft triggerLabel="Menu" title="Site menu" links={[{ href: "#", label: "Home" }]} />
      <CarouselSoft label="Slides"><div>1</div><div>2</div></CarouselSoft>
      <TabsSoft label="Sections" items={[{ id: "a", title: "A", content: "Lorem" }]} />
      <AudioPlayerSoft src="" title="Lorem" />
      <TextFieldSoft label="Name" />
      <TextAreaSoft label="Notes" />
      <CheckboxSoft label="Terms" />
      <SwitchSoft label="Alerts" />
      <RadioGroupSoft label="Pick" options={[{ value: "a", label: "A" }]} />
      <SelectSoft label="Fruit" items={[{ id: "a", label: "Apple" }]} />
      <BarChartSoft title="Bars" data={chartData} />
      <LineChartSoft title="Line" data={chartData} />
      <DonutChartSoft title="Donut" data={chartData} />
      <SparklineSoft title="Spark" data={chartData} />
      <ModalSoft title="Edit" trigger={<ButtonSoft>Open</ButtonSoft>}>Body</ModalSoft>
      <ToastRegionSoft />
      <ButtonSwiss>Button</ButtonSwiss>
      <IconButtonSwiss aria-label="Add">+</IconButtonSwiss>
      <TagSwiss>Tag</TagSwiss>
      <TextLinkSwiss href="#">Link</TextLinkSwiss>
      <ChipSwiss>Chip</ChipSwiss>
      <CardSwiss>Card</CardSwiss>
      <StackCardSwiss>Stack</StackCardSwiss>
      <ProjectCardSwiss href="#" initial="A" title="Alpha" />
      <TopBarSwiss brand="Brand" />
      <FooterSwiss columns={["One", "Two"]} />
      <BottomNavSwiss label="Main" items={[{ href: "#", label: "Home", icon: "■", current: true }]} />
      <MenuOverlaySwiss triggerLabel="Menu" title="Site menu" links={[{ href: "#", label: "Home" }]} />
      <CarouselSwiss label="Slides"><div>1</div><div>2</div></CarouselSwiss>
      <TabsSwiss label="Sections" items={[{ id: "a", title: "A", content: "Lorem" }]} />
      <AudioPlayerSwiss src="" title="Lorem" />
      <TextFieldSwiss label="Name" />
      <TextAreaSwiss label="Notes" />
      <CheckboxSwiss label="Terms" />
      <SwitchSwiss label="Alerts" />
      <RadioGroupSwiss label="Pick" options={[{ value: "a", label: "A" }]} />
      <SelectSwiss label="Fruit" items={[{ id: "a", label: "Apple" }]} />
      <BarChartSwiss title="Bars" data={chartData} />
      <LineChartSwiss title="Line" data={chartData} />
      <DonutChartSwiss title="Donut" data={chartData} />
      <SparklineSwiss title="Spark" data={chartData} />
      <ModalSwiss title="Edit" trigger={<ButtonSwiss>Open</ButtonSwiss>}>Body</ModalSwiss>
      <ToastRegionSwiss />
      <ClientOnlyProps />
      <Shape kind="circle" />
      <ShapeMosaic cols={2} tiles={[{ kind: "circle", color: "red" }, { kind: "square", color: "blue" }]} />
      <Stamp text="Lorem" />
      <Pattern kind="checker" />
      <Ribbon text="Lorem" />
      <SkewBar />
      <KineticRule />
      <Composition cols={2} rows={2} cells={[{ col: 1, row: 1, node: <Shape kind="circle" /> }]} />
    </main>
  );
}
