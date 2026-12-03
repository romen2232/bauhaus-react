import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, Text } from "react-native";
import { TextLinkSoft } from "../../soft/TextLinkSoft/TextLinkSoft";
import { BottomNavSoft } from "../../soft/BottomNavSoft/BottomNavSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const flush = () => new Promise((r) => setImmediate(r));

describe("link press on native", () => {
  let unhandled: unknown[];
  const onUnhandled = (reason: unknown) => void unhandled.push(reason);
  beforeEach(() => {
    unhandled = [];
    process.on("unhandledRejection", onUnhandled);
    jest.spyOn(Linking, "openURL").mockRejectedValue(new Error("not a URL"));
  });
  afterEach(() => {
    process.off("unhandledRejection", onUnhandled);
    jest.restoreAllMocks();
  });

  it("BottomNav item onPress is called, then openURL runs, with no unhandled rejection", async () => {
    const onPress = jest.fn();
    await render(<BottomNavSoft label="Main" items={[{ href: "/s", label: "Search", icon: "S", onPress }]} />);
    await fireEvent.press(screen.getByRole("link", { name: "Search" }));
    await flush();
    await flush();
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(Linking.openURL).toHaveBeenCalledWith("/s");
    expect(unhandled).toEqual([]);
  });

  it("TextLink press does not leave an unhandled rejection", async () => {
    await render(<Text><TextLinkSoft href="/d">docs</TextLinkSoft></Text>);
    await fireEvent.press(screen.getByRole("link", { name: /docs/ }));
    await flush();
    await flush();
    expect(unhandled).toEqual([]);
  });
});
