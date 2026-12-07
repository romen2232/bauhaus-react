import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { AudioPlayerSwiss } from "./AudioPlayerSwiss";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const seekBar = () => screen.getByRole("adjustable", { name: "Seek" });
const act = (name: "increment" | "decrement") => fireEvent(seekBar(), "accessibilityAction", { nativeEvent: { actionName: name } });
const layout = (width: number) => ({ nativeEvent: { layout: { width, height: 24, x: 0, y: 0 } } });

describe("AudioPlayerSwiss", () => {
  it("is a button named Play <title> that toggles uncontrolled and reports it", async () => {
    const onPlayingChange = jest.fn();
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" onPlayingChange={onPlayingChange} />);
    await fireEvent.press(screen.getByRole("button", { name: "Play Intro" }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Pause Intro" })).toBeTruthy();
  });

  it("stays put but asks when playing is controlled", async () => {
    const onPlayingChange = jest.fn();
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" playing={false} onPlayingChange={onPlayingChange} />);
    await fireEvent.press(screen.getByRole("button", { name: "Play Intro" }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Play Intro" })).toBeTruthy();
  });

  it("has a square play button with a 1px ink frame", async () => {
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" />);
    const style = StyleSheet.flatten(screen.getByRole("button", { name: "Play Intro" }).props.style);
    expect(style).toMatchObject({ width: 44, height: 44, borderWidth: 1 });
    expect(style.borderRadius).toBeUndefined();
  });

  it("describes the scrubber to screen readers", async () => {
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} currentTime={10} />);
    expect(seekBar().props.accessibilityValue).toEqual({ min: 0, max: 60, now: 10, text: "0:10 of 1:00" });
  });

  it("seeks 5 seconds per increment and decrement, clamped to the track", async () => {
    const onSeek = jest.fn();
    const { rerender } = await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} currentTime={10} onSeek={onSeek} />);
    await act("increment");
    expect(onSeek).toHaveBeenLastCalledWith(15);
    await act("decrement");
    expect(onSeek).toHaveBeenLastCalledWith(5);
    await rerender(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} currentTime={58} onSeek={onSeek} />);
    await act("increment");
    expect(onSeek).toHaveBeenLastCalledWith(60);
    await rerender(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} currentTime={2} onSeek={onSeek} />);
    await act("decrement");
    expect(onSeek).toHaveBeenLastCalledWith(0);
  });

  it("without a duration shows --:-- and never seeks", async () => {
    const onSeek = jest.fn();
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" onSeek={onSeek} />);
    expect(screen.getByText("0:00 / --:--")).toBeTruthy();
    await act("increment");
    await act("decrement");
    expect(onSeek).not.toHaveBeenCalled();
  });

  it.each([Number.NaN, 0, Number.POSITIVE_INFINITY])("treats duration %s as unknown", async (duration) => {
    const onSeek = jest.fn();
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={duration} onSeek={onSeek} />);
    expect(screen.getByText("0:00 / --:--")).toBeTruthy();
    expect(seekBar().props.accessibilityValue.max).toBe(0);
    await act("increment");
    expect(onSeek).not.toHaveBeenCalled();
  });

  it("seeks to the touched position on the track", async () => {
    const onSeek = jest.fn();
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} onSeek={onSeek} testID="p" />);
    await fireEvent(screen.getByTestId("p-track"), "layout", layout(200));
    await fireEvent(screen.getByTestId("p-track"), "responderGrant", { nativeEvent: { locationX: 100 } });
    expect(onSeek).toHaveBeenLastCalledWith(30);
    await fireEvent(screen.getByTestId("p-track"), "responderMove", { nativeEvent: { locationX: 150 } });
    expect(onSeek).toHaveBeenLastCalledWith(45);
  });

  it("seeks visually when uncontrolled", async () => {
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} />);
    await act("increment");
    expect(screen.getByText("0:05 / 1:00")).toBeTruthy();
    expect(seekBar().props.accessibilityValue.now).toBe(5);
  });

  it("clamps the thumb when currentTime passes the duration", async () => {
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} currentTime={90} />);
    expect(seekBar().props.accessibilityValue.now).toBe(60);
  });

  it("uses renderTime when given", async () => {
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} renderTime={({ elapsed, total }) => `${elapsed} of ${total}`} />);
    expect(screen.getByText("0:00 of 1:00")).toBeTruthy();
  });

  it("keeps the gesture when a parent scroll view asks for it", async () => {
    await render(<AudioPlayerSwiss src="a.mp3" title="Intro" duration={60} testID="p" />);
    expect(screen.getByTestId("p-track").props.onResponderTerminationRequest()).toBe(false);
  });
});
