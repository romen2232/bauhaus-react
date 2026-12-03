import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet, Text } from "react-native";
import { TextLinkSwiss } from "./TextLinkSwiss";

const link = () => StyleSheet.flatten(screen.getByRole("link", { name: /docs/ }).props.style);

describe("TextLinkSwiss", () => {
  it("is nested Text with no arrow by default and no underline until pressed", async () => {
    await render(
      <Text>
        Read <TextLinkSwiss href="/d">docs</TextLinkSwiss>
      </Text>,
    );
    expect(screen.getByRole("link", { name: /docs/ }).type).toBe("Text");
    expect(screen.queryByText(/→/, { includeHiddenElements: true })).toBeNull();
    expect(link().textDecorationLine).toBeUndefined();
    await fireEvent(screen.getByRole("link", { name: /docs/ }), "pressIn");
    expect(link().textDecorationLine).toBe("underline");
    await fireEvent(screen.getByRole("link", { name: /docs/ }), "pressOut");
    expect(link().textDecorationLine).toBeUndefined();
  });
});
