import { render, screen } from "@testing-library/react-native";
import { Text, View } from "react-native";
import { ArrowLink } from "../components/primitives/ArrowLink/ArrowLink";
import { HighlightText } from "../components/primitives/HighlightText/HighlightText";
import { CardSoft } from "../components/soft/CardSoft/CardSoft";
import { FooterSoft } from "../components/soft/FooterSoft/FooterSoft";
import { TextLinkSoft } from "../components/soft/TextLinkSoft/TextLinkSoft";
import { TextLinkPlayful } from "../components/playful/TextLinkPlayful/TextLinkPlayful";
import { TextLinkSwiss } from "../components/swiss/TextLinkSwiss/TextLinkSwiss";
import { labelChildren } from "./label-children";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("inline content in container slots", () => {
  it("CardSoft keeps text and a TextLink in ONE label, the link nested inside", async () => {
    await render(
      <CardSoft testID="c">
        Read the <TextLinkSoft href="/d">docs</TextLinkSoft>.
      </CardSoft>,
    );
    const link = screen.getByRole("link", { name: /docs/ });
    expect(link.parent?.type).toBe("Text");
    expect(link.parent?.parent?.type).toBe("View");
    const label = link.parent!;
    expect(label.props.children).toHaveLength(3);
    expect(JSON.stringify(label.props.children)).toContain("Read the ");
    expect(screen.getByTestId("c-body", { includeHiddenElements: true }).children).toHaveLength(1);
  });

  it("FooterSoft column keeps the same run in one label", async () => {
    await render(<FooterSoft columns={[<>Read the <TextLinkSoft href="/d">docs</TextLinkSoft>.</>]} bottom="x" testID="f" />);
    const label = screen.getByRole("link", { name: /docs/ }).parent!;
    expect(label.type).toBe("Text");
    expect(label.props.children).toHaveLength(3);
  });

  it("joins every inline-marked component into the run", () => {
    const out = labelChildren(
      <>
        a <TextLinkSoft href="/1">b</TextLinkSoft><TextLinkPlayful href="/2">c</TextLinkPlayful>
        <TextLinkSwiss href="/3">d</TextLinkSwiss><ArrowLink href="/4">e</ArrowLink>
        <HighlightText.Mark>f</HighlightText.Mark>
      </>,
      null,
    );
    expect(out).toHaveLength(1);
  });

  it("still splits runs on non-inline elements", () => {
    const out = labelChildren(
      <>
        a <TextLinkSoft href="/1">b</TextLinkSoft><View /> c
      </>,
      null,
    );
    expect(out).toHaveLength(3);
  });

  it("does not inline a plain Text", () => {
    expect(labelChildren(<>a <Text>b</Text></>, null)).toHaveLength(2);
  });
});
