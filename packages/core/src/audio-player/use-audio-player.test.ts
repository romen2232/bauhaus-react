import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AUDIO_GLYPH, NATIVE_SEEK_STEP, SEEK_LABEL } from "./types.ts";
import { useAudioPlayer } from "./use-audio-player.ts";

describe("useAudioPlayer", () => {
  it("toggles uncontrolled and reports the change", () => {
    const onPlayingChange = vi.fn();
    const { result } = renderHook(() => useAudioPlayer({ title: "Intro", onPlayingChange }));
    expect(result.current.playing).toBe(false);
    expect(result.current.playLabel).toBe("Play Intro");
    act(() => result.current.toggle());
    expect(result.current.playing).toBe(true);
    expect(result.current.playLabel).toBe("Pause Intro");
    expect(onPlayingChange).toHaveBeenCalledWith(true);
  });

  it("asks for the change but stays put when playing is controlled", () => {
    const onPlayingChange = vi.fn();
    const { result } = renderHook(() => useAudioPlayer({ title: "Intro", playing: false, onPlayingChange }));
    act(() => result.current.toggle());
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    expect(result.current.playing).toBe(false);
  });

  it("seeks uncontrolled within the duration and reports it", () => {
    const onSeek = vi.fn();
    const { result } = renderHook(() => useAudioPlayer({ title: "T", duration: 60, onSeek }));
    act(() => result.current.seek(42));
    expect(result.current.value).toBe(42);
    expect(result.current.elapsed).toBe("0:42");
    expect(onSeek).toHaveBeenCalledWith(42);
  });

  it("clamps a seek to 0..duration", () => {
    const onSeek = vi.fn();
    const { result } = renderHook(() => useAudioPlayer({ title: "T", duration: 60, onSeek }));
    act(() => result.current.seek(90));
    expect(onSeek).toHaveBeenLastCalledWith(60);
    act(() => result.current.seek(-5));
    expect(onSeek).toHaveBeenLastCalledWith(0);
  });

  it("follows a controlled currentTime", () => {
    const { result, rerender } = renderHook((p: { t: number }) => useAudioPlayer({ title: "T", duration: 60, currentTime: p.t }), { initialProps: { t: 10 } });
    expect(result.current.value).toBe(10);
    rerender({ t: 25 });
    expect(result.current.value).toBe(25);
    expect(result.current.elapsed).toBe("0:25");
  });

  it("uses duration for the total and the scrubber max", () => {
    const { result } = renderHook(() => useAudioPlayer({ title: "T", duration: 125 }));
    expect(result.current.max).toBe(125);
    expect(result.current.total).toBe("2:05");
  });

  it.each([undefined, Number.NaN, 0, Number.POSITIVE_INFINITY, -4])("treats duration %s as unknown", (duration) => {
    const onSeek = vi.fn();
    const { result } = renderHook(() => useAudioPlayer({ title: "T", duration, onSeek }));
    expect(result.current.max).toBe(0);
    expect(result.current.total).toBe("--:--");
    act(() => result.current.seek(10));
    expect(onSeek).not.toHaveBeenCalled();
  });

  it("ignores a non-finite seek", () => {
    const onSeek = vi.fn();
    const { result } = renderHook(() => useAudioPlayer({ title: "T", duration: 60, onSeek }));
    act(() => result.current.seek(Number.NaN));
    act(() => result.current.seek(Number.POSITIVE_INFINITY));
    expect(onSeek).not.toHaveBeenCalled();
  });

  it("clamps the thumb when currentTime is past the duration", () => {
    const { result } = renderHook(() => useAudioPlayer({ title: "T", currentTime: 90, duration: 60 }));
    expect(result.current.value).toBe(60);
  });

  it("clamps a negative or non-finite currentTime to 0", () => {
    expect(renderHook(() => useAudioPlayer({ title: "T", currentTime: -3, duration: 60 })).result.current.value).toBe(0);
    expect(renderHook(() => useAudioPlayer({ title: "T", currentTime: Number.NaN, duration: 60 })).result.current.elapsed).toBe("0:00");
  });

  it("exports the shared audio constants", () => {
    expect(AUDIO_GLYPH).toEqual({ play: "▶", pause: "❚❚" });
    expect(SEEK_LABEL).toBe("Seek");
    expect(NATIVE_SEEK_STEP).toBe(5);
  });
});
