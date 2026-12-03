import { render, screen } from "@testing-library/react-native";
import { StyleSheet, useWindowDimensions } from "react-native";
import { text } from "@bauhaus/tokens";
import { DisplayHeading } from "./DisplayHeading";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));
const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });

describe("DisplayHeading", () => {
  beforeEach(() => width(400));

  it("is a header with display type", async () => {
    await render(<DisplayHeading>Bauhaus</DisplayHeading>);
    const h = screen.getByRole("header", { name: "Bauhaus" });
    expect(StyleSheet.flatten(h.props.style)).toMatchObject({ textTransform: "uppercase", fontSize: text["5xl"].size });
  });

  it("steps up at the md width", async () => {
    width(768);
    await render(<DisplayHeading size="4xl">Big</DisplayHeading>);
    expect(StyleSheet.flatten(screen.getByRole("header").props.style).fontSize).toBe(text["9xl"].size);
  });

  it("hides the echo copy from accessibility and keeps one header", async () => {
    await render(<DisplayHeading echo>Title</DisplayHeading>);
    expect(screen.getAllByRole("header")).toHaveLength(1);
    expect(screen.getAllByText("Title", { includeHiddenElements: true })).toHaveLength(2);
    expect(screen.getAllByText("Title")).toHaveLength(1);
  });
});
