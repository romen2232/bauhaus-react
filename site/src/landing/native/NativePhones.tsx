// The lazily loaded half of the native showcase: everything that pulls in react-native-web and the
// bauhaus-react-native sources lives here, in its own chunk.
import { useState, type ComponentType } from "react";
import { ScrollView, View } from "react-native";
import {
  BottomNavPlayful,
  BottomNavSoft,
  BottomNavSwiss,
  ButtonPlayful,
  ButtonSoft,
  ButtonSwiss,
  DisplayHeading,
  HEX,
  SOFT_HEX,
  SWISS_HEX,
  SwitchPlayful,
  SwitchSoft,
  SwitchSwiss,
  TagPlayful,
  TagSoft,
  TagSwiss,
  TextFieldPlayful,
  TextFieldSoft,
  TextFieldSwiss,
  TopBarPlayful,
  TopBarSoft,
  TopBarSwiss,
} from "bauhaus-react-native";
import type { SingleLook } from "../../look/LookContext";
import type { PhonesProps } from "./NativeShowcase";
import "./native-fonts.css";

// The skins of one component differ in props (tone sets), so the kit types them loosely.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = ComponentType<any>;

const KIT: Record<SingleLook, Record<"TopBar" | "Tag" | "TextField" | "Switch" | "Button" | "BottomNav", Any>> = {
  playful: { TopBar: TopBarPlayful, Tag: TagPlayful, TextField: TextFieldPlayful, Switch: SwitchPlayful, Button: ButtonPlayful, BottomNav: BottomNavPlayful },
  swiss: { TopBar: TopBarSwiss, Tag: TagSwiss, TextField: TextFieldSwiss, Switch: SwitchSwiss, Button: ButtonSwiss, BottomNav: BottomNavSwiss },
  soft: { TopBar: TopBarSoft, Tag: TagSoft, TextField: TextFieldSoft, Switch: SwitchSoft, Button: ButtonSoft, BottomNav: BottomNavSoft },
};

const SCREEN: Record<SingleLook, string> = { playful: HEX.paper, swiss: SWISS_HEX.white, soft: SOFT_HEX.sand };
const TAG_TONE: Record<SingleLook, string | undefined> = { playful: "yellow", swiss: undefined, soft: "blue" };

const SECTIONS = [
  { key: "book", label: "Book", icon: "●" },
  { key: "visits", label: "Visits", icon: "■" },
  { key: "profile", label: "Profile", icon: "▲" },
] as const;

/** A small booking screen, built only from bauhaus-react-native components in one look. */
function Phone({ look, frame }: { look: SingleLook; frame: string }) {
  const { TopBar, Tag, TextField, Switch, Button, BottomNav } = KIT[look];
  const [section, setSection] = useState<string>("book");
  const [booked, setBooked] = useState(false);
  return (
    <figure data-testid="native-phone" data-look={look} className="flex shrink-0 flex-col items-center gap-3">
      <div className={`flex h-[600px] w-[300px] flex-col overflow-hidden border-2 border-bh-ink ${frame}`}>
        <View style={{ flex: 1, backgroundColor: SCREEN[look] }}>
          <TopBar brand="Bistro" />
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 16 }}>
            <Tag tone={TAG_TONE[look]}>Open tonight</Tag>
            <DisplayHeading size="xl">Book a table</DisplayHeading>
            <TextField label="Name" placeholder="Ada Lovelace" />
            <Switch label="Notifications" defaultSelected />
            <Button onPress={() => setBooked((b) => !b)}>{booked ? "Booked" : "Reserve"}</Button>
          </ScrollView>
          <BottomNav
            label="App sections"
            showLabels
            items={SECTIONS.map((s) => ({
              href: s.key,
              label: s.label,
              icon: s.icon,
              current: section === s.key,
              onPress: () => setSection(s.key),
            }))}
          />
        </View>
      </div>
      <figcaption className="font-bh-mono text-xs uppercase tracking-[0.1em] text-bh-muted-text">
        {look[0]!.toUpperCase() + look.slice(1)}
      </figcaption>
    </figure>
  );
}

/** One phone per look. Frames share one corner style: rounded only when every phone is Soft. */
export default function NativePhones({ looks }: PhonesProps) {
  const frame = looks.every((l) => l === "soft") ? "rounded-[2rem]" : "";
  return (
    <>
      {looks.map((look) => (
        <Phone key={look} look={look} frame={frame} />
      ))}
    </>
  );
}
