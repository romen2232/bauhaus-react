import {
  BottomNavPlayful,
  BottomNavSoft,
  BottomNavSwiss,
  ButtonPlayful,
  ButtonSoft,
  ButtonSwiss,
  FooterPlayful,
  FooterSoft,
  FooterSwiss,
  TopBarPlayful,
  TopBarSoft,
  TopBarSwiss,
} from "bauhaus-react-native";
import { Text } from "react-native";
import { Stack } from "./shared";

const ITEMS = [
  { href: "/home", label: "Home", icon: <Text>H</Text>, current: true },
  { href: "/work", label: "Work", icon: <Text>W</Text> },
  { href: "/about", label: "About", icon: <Text>A</Text> },
];
const META = [<Text key="a">Madrid</Text>, <Text key="b">2026</Text>];
const COLUMNS = [<Text key="a">Column one</Text>, <Text key="b">Column two</Text>, <Text key="c">Column three</Text>];

/** TopBar, Footer and BottomNav in every look. */
export function ChromeScreen() {
  return (
    <>
      <Stack title="TopBar">
        <TopBarPlayful brand={<Text>Playful</Text>} meta={META} action={<ButtonPlayful>Menu</ButtonPlayful>} />
        <TopBarPlayful brand={<Text>Playful bare</Text>} />
        <TopBarSoft brand={<Text>Soft</Text>} meta={META} action={<ButtonSoft>Menu</ButtonSoft>} />
        <TopBarSoft brand={<Text>Soft bare</Text>} />
        <TopBarSwiss brand={<Text>Swiss</Text>} meta={META} action={<ButtonSwiss>Menu</ButtonSwiss>} />
        <TopBarSwiss brand={<Text>Swiss bare</Text>} />
      </Stack>
      <Stack title="Footer">
        <FooterPlayful columns={COLUMNS} bottom={<Text>Bottom</Text>} />
        <FooterPlayful columns={COLUMNS} />
        <FooterSoft columns={COLUMNS} bottom={<Text>Bottom</Text>} />
        <FooterSoft columns={COLUMNS} />
        <FooterSwiss columns={COLUMNS} bottom={<Text>Bottom</Text>} />
        <FooterSwiss columns={COLUMNS} />
      </Stack>
      <Stack title="BottomNav">
        <BottomNavPlayful label="Playful nav" items={ITEMS} />
        <BottomNavPlayful label="Playful nav labelled" items={ITEMS} showLabels />
        <BottomNavSoft label="Soft nav" items={ITEMS} />
        <BottomNavSoft label="Soft nav labelled" items={ITEMS} showLabels />
        <BottomNavSwiss label="Swiss nav" items={ITEMS} />
        <BottomNavSwiss label="Swiss nav labelled" items={ITEMS} showLabels />
      </Stack>
    </>
  );
}
