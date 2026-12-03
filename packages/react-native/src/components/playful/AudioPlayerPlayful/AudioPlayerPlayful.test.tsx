import { render, screen } from "@testing-library/react-native";
import { AudioPlayerPlayful } from "./AudioPlayerPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("AudioPlayerPlayful", () => {
  it("renders the play button, the scrubber and the time", async () => {
    await render(<AudioPlayerPlayful src="a.mp3" title="Intro" duration={60} currentTime={10} />);
    expect(screen.getByRole("button", { name: "Play Intro" })).toBeTruthy();
    expect(screen.getByRole("adjustable", { name: "Seek" })).toBeTruthy();
    expect(screen.getByText("0:10 / 1:00")).toBeTruthy();
  });
});
