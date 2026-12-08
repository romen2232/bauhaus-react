import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { CardSoft } from "./CardSoft/CardSoft";
import { CheckboxSoft } from "./CheckboxSoft/CheckboxSoft";
import { ModalSoft } from "./ModalSoft/ModalSoft";
import { RadioGroupSoft } from "./RadioGroupSoft/RadioGroupSoft";
import { StackCardSoft } from "./StackCardSoft/StackCardSoft";
import { SwitchSoft } from "./SwitchSoft/SwitchSoft";
import { TextFieldSoft } from "./TextFieldSoft/TextFieldSoft";
import { SwitchPlayful } from "../playful/SwitchPlayful/SwitchPlayful";

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  const { useRef } = require("react");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => false),
    useSharedValue: (v: number) => useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: jest.fn((v: number) => v),
  };
});

const colorOf = (text: string) => StyleSheet.flatten(screen.getByText(text).props.style).color;

const controls = (
  <>
    <SwitchSoft label="Digest" />
    <CheckboxSoft label="Terms" isInvalid errorMessage="Accept to continue" />
    <RadioGroupSoft label="Plan" options={[{ value: "a", label: "Monthly" }]} />
    <TextFieldSoft label="Name" />
  </>
);
const LABELS = ["Digest", "Terms", "Accept to continue", "Plan", "Monthly", "Name"];

describe("Soft labels take the colour of the ground they sit on", () => {
  it("is ink on a plain screen", async () => {
    await render(controls);
    for (const text of LABELS) expect([text, colorOf(text)]).toEqual([text, color.ink]);
  });

  it("is ink in the body of a CardSoft", async () => {
    await render(<CardSoft>{controls}</CardSoft>);
    for (const text of LABELS) expect([text, colorOf(text)]).toEqual([text, color.ink]);
  });

  it("is paper in the charcoal header of a CardSoft", async () => {
    await render(<CardSoft header={<SwitchSoft label="Digest" />}>Body</CardSoft>);
    expect(colorOf("Digest")).toBe(color.paper);
  });

  it("is ink again on a light ground nested in the card", async () => {
    await render(
      <CardSoft>
        <StackCardSoft>
          <SwitchSoft label="Digest" />
        </StackCardSoft>
      </CardSoft>,
    );
    expect(colorOf("Digest")).toBe(color.ink);
  });

  it("is ink in a modal opened from inside the card", async () => {
    await render(
      <CardSoft>
        <ModalSoft title="Settings" isOpen onOpenChange={() => {}}>
          <SwitchSoft label="Digest" />
        </ModalSoft>
      </CardSoft>,
    );
    expect(colorOf("Digest")).toBe(color.ink);
  });

  it("does not change a look that colours its own label", async () => {
    await render(
      <CardSoft>
        <SwitchPlayful label="Digest" />
      </CardSoft>,
    );
    expect(colorOf("Digest")).toBe(color.ink);
  });
});
