import { render, screen } from "@testing-library/react-native";
import { FieldDescription, FieldError, FieldLabel } from "./index";

const styles = { container: {}, label: {} };

describe("FieldLabel", () => {
  it("appends the required marker to the same text", async () => {
    await render(<FieldLabel styles={{ label: styles, required: styles }} isRequired>Name</FieldLabel>);
    expect(screen.getByText("Name (required)")).toBeTruthy();
  });

  it("renders only the label text when not required", async () => {
    await render(<FieldLabel styles={{ label: styles, required: styles }}>Name</FieldLabel>);
    expect(screen.getByText("Name")).toBeTruthy();
    expect(screen.queryByText(/required/)).toBeNull();
  });

  it("renders nothing visible when hidden", async () => {
    await render(<FieldLabel styles={{ label: styles, required: styles }} hideLabel>Name</FieldLabel>);
    expect(screen.queryByText("Name")).toBeNull();
  });
});

describe("FieldDescription", () => {
  it("renders nothing without children", async () => {
    const { toJSON } = await render(<FieldDescription styles={styles} />);
    expect(toJSON()).toBeNull();
  });

  it("renders the text", async () => {
    await render(<FieldDescription styles={styles}>Help</FieldDescription>);
    expect(screen.getByText("Help")).toBeTruthy();
  });
});

describe("FieldError", () => {
  it("is a polite live region", async () => {
    await render(<FieldError styles={{ error: styles, errorMarker: styles }} marker>Bad</FieldError>);
    expect(screen.getByText("Bad").props.accessibilityLiveRegion).toBe("polite");
  });

  it("hides its marker from accessibility", async () => {
    await render(<FieldError styles={{ error: styles, errorMarker: styles }} marker>Bad</FieldError>);
    const marker = screen.getByTestId("field-error-marker", { includeHiddenElements: true });
    expect(marker.props.accessibilityElementsHidden).toBe(true);
    expect(marker.props.importantForAccessibility).toBe("no-hide-descendants");
  });

  it("renders nothing without children", async () => {
    const { toJSON } = await render(<FieldError styles={{ error: styles, errorMarker: styles }} />);
    expect(toJSON()).toBeNull();
  });
});
