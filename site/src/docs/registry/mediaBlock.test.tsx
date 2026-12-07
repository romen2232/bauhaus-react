import { render, screen } from "@testing-library/react";
import { REGISTRY } from "./index";

// The image covers the whole colour block, so the block only shows through transparent areas.
it("the MediaBlock demo uses a cut-out image, so the chosen colour shows behind it", () => {
  const entry = REGISTRY.find((e) => e.slug === "media-block")!;
  render(<>{entry.agnostic!.demo({ color: "red" })}</>);
  const svg = decodeURIComponent(screen.getByRole("img").getAttribute("src")!.split(",")[1]!);
  const canvas = new DOMParser().parseFromString(svg, "image/svg+xml");
  const [, , width, height] = canvas.documentElement.getAttribute("viewBox")!.split(" ");
  const backdrop = [...canvas.querySelectorAll("rect")].filter((r) => r.getAttribute("width") === width && r.getAttribute("height") === height);
  expect(backdrop).toHaveLength(0);
});
