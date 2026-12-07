import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { AudioPlayerSoft } from "./AudioPlayerSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("AudioPlayerSoft", () => {
  it("shows the elapsed time as a big numeral and the total small", async () => {
    await render(<AudioPlayerSoft src="a.mp3" title="Intro" duration={125} currentTime={65} />);
    expect(screen.getByText("1:05")).toBeTruthy();
    expect(screen.getByText("/ 2:05")).toBeTruthy();
  });

  it("is a play button and a seek control", async () => {
    await render(<AudioPlayerSoft src="a.mp3" title="Intro" duration={60} />);
    expect(screen.getByRole("button", { name: "Play Intro" })).toBeTruthy();
    expect(screen.getByRole("adjustable", { name: "Seek" })).toBeTruthy();
  });

  it("renderTime replaces the big numeral", async () => {
    await render(<AudioPlayerSoft src="a.mp3" title="Intro" duration={125} currentTime={65} renderTime={({ elapsed, total }) => <Text>{`${elapsed} of ${total}`}</Text>} />);
    expect(screen.getByText("1:05 of 2:05")).toBeTruthy();
    expect(screen.queryByText("/ 2:05")).toBeNull();
  });
});
