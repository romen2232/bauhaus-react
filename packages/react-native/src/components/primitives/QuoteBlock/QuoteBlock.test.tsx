import { render, screen } from "@testing-library/react-native";
import { QuoteBlock } from "./QuoteBlock";

it("renders the quote, a hidden mark and the cite", async () => {
  await render(<QuoteBlock cite="Walter Gropius">Less is more</QuoteBlock>);
  expect(screen.getByText("Less is more")).toBeTruthy();
  expect(screen.getByText("Walter Gropius")).toBeTruthy();
  expect(screen.queryByText("“")).toBeNull();
  expect(screen.getByText("“", { includeHiddenElements: true })).toBeTruthy();
});

it("omits the cite when absent", async () => {
  await render(<QuoteBlock>Quote</QuoteBlock>);
  expect(screen.queryByText("Walter Gropius")).toBeNull();
});
