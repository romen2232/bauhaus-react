import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextLinkPlayful } from "./TextLinkPlayful";

describe("TextLinkPlayful", () => {
  it("underlines the link but not its arrow", async () => {
    await render(<TextLinkPlayful href="/d" arrow="right">docs</TextLinkPlayful>);
    expect(StyleSheet.flatten(screen.getByRole("link", { name: /docs/ }).props.style).textDecorationLine).toBe("underline");
    const arrow = screen.getByText(/→/, { includeHiddenElements: true });
    expect(StyleSheet.flatten(arrow.props.style).textDecorationLine).toBe("none");
  });
});
