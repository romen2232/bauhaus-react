import {
  AudioPlayerPlayful,
  AudioPlayerSoft,
  AudioPlayerSwiss,
  BarChartPlayful,
  BarChartSoft,
  BarChartSwiss,
  DonutChartPlayful,
  DonutChartSoft,
  DonutChartSwiss,
  LineChartPlayful,
  LineChartSoft,
  LineChartSwiss,
  SparklinePlayful,
  SparklineSoft,
  SparklineSwiss,
} from "bauhaus-react-native";
import { useEffect, useState } from "react";
import { Stack } from "./shared";

const MONTHS = [
  { label: "Jan", value: 4 },
  { label: "Feb", value: 9 },
  { label: "Mar", value: -3 },
  { label: "Apr", value: 7 },
  { label: "May", value: 2 },
];
const SERIES = [
  { id: "a", label: "North", data: [{ label: "Jan", value: 1 }, { label: "Feb", value: 5 }, { label: "Mar", value: 3 }] },
  { id: "b", label: "South", data: [{ label: "Jan", value: 2 }, { label: "Mar", value: 6 }] },
  { id: "c", label: "East", data: [{ label: "Jan", value: 4 }, { label: "Feb", value: 1 }, { label: "Mar", value: 2 }] },
];
const SHARES = Array.from({ length: 8 }, (_, i) => ({ label: `Source ${i + 1}`, value: i + 1 }));
const TREND = [3, 5, 2, 8, 6, 9].map((value, i) => ({ label: `P${i + 1}`, value }));

const LOOKS = [
  { name: "Playful", Bar: BarChartPlayful, Line: LineChartPlayful, Donut: DonutChartPlayful, Spark: SparklinePlayful, Audio: AudioPlayerPlayful },
  { name: "Soft", Bar: BarChartSoft, Line: LineChartSoft, Donut: DonutChartSoft, Spark: SparklineSoft, Audio: AudioPlayerSoft },
  { name: "Swiss", Bar: BarChartSwiss, Line: LineChartSwiss, Donut: DonutChartSwiss, Spark: SparklineSwiss, Audio: AudioPlayerSwiss },
] as const;

/** A fake 60 s clock that drives a controlled player, as an app's audio library would. */
function useFakeClock() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setTime((t) => (t >= 60 ? 0 : t + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);
  return { playing, setPlaying, time, setTime };
}

/** Every chart and audio player skin in every look: negative bars, three series, a grouped donut, empty data, controlled and uncontrolled players. */
export function ChartsScreen() {
  const clock = useFakeClock();
  return (
    <>
      {LOOKS.map(({ name, Bar, Line, Donut, Spark, Audio }) => (
        <Stack key={name} title={`Charts ${name}`}>
          <Bar title={`${name} bars`} data={MONTHS} highlight="Feb" />
          <Bar title={`${name} bars, values shown`} data={MONTHS} showValues />
          <Bar title={`${name} bars, empty`} data={[]} />
          <Line title={`${name} lines`} series={SERIES} />
          <Line title={`${name} line, one series`} data={MONTHS} highlight="Apr" />
          <Line title={`${name} lines, empty`} data={[]} />
          <Donut title={`${name} donut, grouped`} data={SHARES} showValues />
          <Donut title={`${name} donut`} data={SHARES.slice(0, 3)} highlight="Source 2" centerCaption="total" />
          <Donut title={`${name} donut, empty`} data={[]} />
          <Spark title={`${name} sparkline`} data={TREND} />
          <Spark title={`${name} sparkline, empty`} data={[]} />
          <Audio src="intro.mp3" title={`${name} intro`} duration={60} />
          <Audio
            src="intro.mp3"
            title={`${name} driven`}
            duration={60}
            playing={clock.playing}
            currentTime={clock.time}
            onPlayingChange={clock.setPlaying}
            onSeek={clock.setTime}
          />
        </Stack>
      ))}
    </>
  );
}
