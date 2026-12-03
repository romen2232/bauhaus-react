import { render, screen } from "@testing-library/react";
import { AudioPlayerSwiss } from "../../swiss/AudioPlayerSwiss/AudioPlayerSwiss";

it("accepts the shared playing, currentTime and duration props and ignores them (the <audio> element is the source of truth)", () => {
  render(<AudioPlayerSwiss src="t.mp3" title="T" playing currentTime={30} duration={60} />);
  expect(screen.getByRole("button", { name: "Play T" })).toBeInTheDocument();
  expect(screen.getByText("0:00 / --:--")).toBeInTheDocument();
});
