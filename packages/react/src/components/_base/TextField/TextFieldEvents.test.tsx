import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextAreaPlayful } from "../../playful/TextAreaPlayful/TextAreaPlayful.js";
import { TextFieldPlayful } from "../../playful/TextFieldPlayful/TextFieldPlayful.js";

it("submits the text on Enter and keeps focus", async () => {
  const onSubmit = vi.fn();
  render(<TextFieldPlayful label="Task" onSubmit={onSubmit} />);
  const input = screen.getByRole("textbox", { name: "Task" });
  await userEvent.type(input, "milk{Enter}");
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith("milk");
  expect(input).toHaveFocus();
});

it("reports losing focus and still turns a required empty field invalid", async () => {
  const onBlur = vi.fn();
  render(<TextFieldPlayful label="Task" isRequired errorMessage="Needed" onBlur={onBlur} />);
  await userEvent.tab();
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalledTimes(1);
  expect(screen.getByText("Needed")).toBeInTheDocument();
});

it("reports losing focus on a text area", async () => {
  const onBlur = vi.fn();
  render(<TextAreaPlayful label="Notes" onBlur={onBlur} />);
  await userEvent.tab();
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalledTimes(1);
});

it("passes the keyboard hints to the input", () => {
  render(<TextFieldPlayful label="Minutes" inputMode="numeric" autoCapitalize="none" />);
  const input = screen.getByRole("textbox", { name: "Minutes" });
  expect(input).toHaveAttribute("inputmode", "numeric");
  expect(input).toHaveAttribute("autocapitalize", "none");
});

// react-aria stops a key from propagating unless its handler asks to continue.
it.each([
  ["without onSubmit", undefined],
  ["with onSubmit", vi.fn()],
])("lets a parent receive keys %s", async (_name, onSubmit) => {
  const onKeyDown = vi.fn();
  render(
    <div onKeyDown={(event) => onKeyDown(event.key)}>
      <TextFieldPlayful label="Task" onSubmit={onSubmit} />
    </div>,
  );
  await userEvent.type(screen.getByRole("textbox", { name: "Task" }), "a{Enter}{Escape}");
  expect(onKeyDown.mock.calls.flat()).toEqual(["a", "Enter", "Escape"]);
});
