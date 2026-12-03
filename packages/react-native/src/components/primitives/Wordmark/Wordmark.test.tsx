import { render, screen } from "@testing-library/react-native";
import { StyleSheet, useWindowDimensions } from "react-native";
import { Wordmark } from "./Wordmark";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));
const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });

beforeEach(() => width(400));

it("sizes the text at 0.18 of the window width", async () => {
  await render(<Wordmark>Bauhaus</Wordmark>);
  expect(StyleSheet.flatten(screen.getByText("Bauhaus").props.style).fontSize).toBeCloseTo(72);
});

it("is a header by default and plain text as a paragraph", async () => {
  await render(<Wordmark>Bauhaus</Wordmark>);
  expect(screen.getByRole("header")).toBeTruthy();
  await screen.unmount();
  await render(<Wordmark as="p">Bauhaus</Wordmark>);
  expect(screen.queryByRole("header")).toBeNull();
});
