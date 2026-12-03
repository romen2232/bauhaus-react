import { render, screen } from "@testing-library/react-native";
import { Text, View } from "react-native";
import { labelChildren } from "./label-children";

describe("labelChildren", () => {
  it("wraps adjacent strings and numbers in one label and keeps elements", async () => {
    await render(<View>{labelChildren(<>Save {2} <Text>x</Text></>, { color: "#111111" })}</View>);
    expect(screen.getByText("Save 2")).toHaveStyle({ color: "#111111" });
    expect(screen.getByText("x")).toBeOnTheScreen();
  });

  it("accepts an array style", async () => {
    await render(<View>{labelChildren("a", [{ color: "#111111" }, { fontSize: 12 }])}</View>);
    expect(screen.getByText("a")).toHaveStyle({ fontSize: 12 });
  });

  it("renders nothing for no children", () => {
    expect(labelChildren(undefined, {})).toEqual([]);
  });
});
