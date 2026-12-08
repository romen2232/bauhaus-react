import { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckboxPlayful } from "../../playful/CheckboxPlayful/CheckboxPlayful";
import { RadioGroupPlayful } from "../../playful/RadioGroupPlayful/RadioGroupPlayful";
import { SelectPlayful } from "../../playful/SelectPlayful/SelectPlayful";
import { TextFieldPlayful } from "../../playful/TextFieldPlayful/TextFieldPlayful";
import { CheckboxSoft } from "../../soft/CheckboxSoft/CheckboxSoft";
import { SelectSoft } from "../../soft/SelectSoft/SelectSoft";
import { SwitchSoft } from "../../soft/SwitchSoft/SwitchSoft";
import { TextAreaSoft } from "../../soft/TextAreaSoft/TextAreaSoft";
import { RadioGroupSwiss } from "../../swiss/RadioGroupSwiss/RadioGroupSwiss";
import { SwitchSwiss } from "../../swiss/SwitchSwiss/SwitchSwiss";
import { TextFieldSwiss } from "../../swiss/TextFieldSwiss/TextFieldSwiss";

const REQUIRED = "This field is required.";
const INVALID = "This value is not valid.";
const items = [{ id: "a", label: "Apple" }];
const options = [
  { value: "a", label: "Email" },
  { value: "b", label: "Phone" },
];

/** The texts an element's aria-describedby points at. */
const described = (el: HTMLElement) =>
  (el.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent ?? "");

describe("required text fields (web)", () => {
  it.each([
    ["TextFieldPlayful", TextFieldPlayful],
    ["TextFieldSwiss", TextFieldSwiss],
    ["TextAreaSoft", TextAreaSoft],
  ] as const)("%s turns invalid with linked text once an empty field is left", async (_, Field) => {
    render(<Field label="Name" isRequired />);
    const input = screen.getByRole("textbox", { name: /Name/ });
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await userEvent.click(input);
    await userEvent.type(input, "  ");
    await userEvent.tab();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(described(input)).toContain(REQUIRED);
    await userEvent.type(input, "Ada");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("never marks a disabled field", () => {
    render(<TextFieldPlayful label="Name" isRequired isDisabled />);
    fireEvent.blur(screen.getByRole("textbox"));
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("lets an explicit isInvalid={false} win", async () => {
    render(<TextFieldPlayful label="Name" isRequired isInvalid={false} />);
    await userEvent.click(screen.getByRole("textbox"));
    await userEvent.tab();
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("lets errorMessage and validate win over the required text", async () => {
    render(
      <>
        <TextFieldPlayful label="First" isRequired errorMessage="Tell us your name" />
        <TextFieldPlayful label="Last" isRequired validate={(v) => (v ? true : "Surname needed")} />
      </>,
    );
    await userEvent.click(screen.getByRole("textbox", { name: /First/ }));
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByText("Tell us your name")).toBeInTheDocument();
    expect(screen.getByText("Surname needed")).toBeInTheDocument();
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("never shows an invalid field by colour alone", () => {
    render(<TextFieldPlayful label="Name" defaultValue="x" isInvalid />);
    expect(described(screen.getByRole("textbox"))).toContain(INVALID);
  });

  it("shows the required text when the app marks an empty required field invalid", () => {
    render(<TextFieldPlayful label="Name" isRequired isInvalid />);
    expect(screen.getByText(REQUIRED)).toBeInTheDocument();
  });
});

describe("required toggles, groups and selects (web)", () => {
  it.each([
    ["CheckboxSoft", CheckboxSoft, "checkbox"],
    ["SwitchSwiss", SwitchSwiss, "switch"],
  ] as const)("%s turns invalid with linked text once left off", async (_, Toggle, role) => {
    render(<Toggle label="Agree" isRequired />);
    const control = screen.getByRole(role);
    await userEvent.tab();
    expect(control).toHaveFocus();
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await userEvent.tab();
    expect(control).toHaveAttribute("aria-invalid", "true");
    expect(described(control)).toContain(REQUIRED);
    await userEvent.click(control);
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it.each([
    ["RadioGroupPlayful", RadioGroupPlayful],
    ["RadioGroupSwiss", RadioGroupSwiss],
  ] as const)("%s turns invalid with linked text once focus leaves the group", async (_, Group) => {
    render(<Group label="Contact" options={options} isRequired />);
    await userEvent.tab();
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await userEvent.tab();
    const group = screen.getByRole("radiogroup");
    expect(group).toHaveAttribute("aria-invalid", "true");
    expect(described(group)).toContain(REQUIRED);
    await userEvent.click(screen.getByRole("radio", { name: "Phone" }));
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it.each([
    ["SelectPlayful", SelectPlayful],
    ["SelectSoft", SelectSoft],
  ] as const)("%s turns invalid with linked text once focus leaves the trigger", async (_, Select) => {
    render(<Select label="Fruit" items={items} isRequired />);
    const trigger = screen.getByRole("button", { name: /Fruit/ });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await userEvent.tab();
    expect(described(trigger)).toContain(REQUIRED);
  });

  it("does not mark a select while its list is open", async () => {
    render(<SelectPlayful label="Fruit" items={items} isRequired />);
    await userEvent.click(screen.getByRole("button", { name: /Fruit/ }));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await userEvent.click(screen.getByRole("option", { name: "Apple" }));
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });
});

describe("required fields in a form (web)", () => {
  const Form = ({ behavior }: { behavior?: "aria" | "native" }) => (
    <form aria-label="Signup" onSubmit={(e) => e.preventDefault()}>
      <TextFieldPlayful label="Name" isRequired validationBehavior={behavior} />
      <CheckboxPlayful label="Agree" isRequired validationBehavior={behavior} />
      <SwitchSoft label="Notify" isRequired validationBehavior={behavior} />
      <RadioGroupPlayful label="Contact" options={options} isRequired validationBehavior={behavior} />
      <SelectPlayful label="Fruit" items={items} isRequired validationBehavior={behavior} />
      <button type="submit">Send</button>
      <button type="reset">Clear</button>
    </form>
  );

  it("marks every empty required field on submit and clears them on reset", async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <TextFieldPlayful label="Name" isRequired />
        <CheckboxPlayful label="Agree" isRequired />
        <SwitchSoft label="Notify" isRequired />
        <RadioGroupPlayful label="Contact" options={options} isRequired />
        <SelectPlayful label="Fruit" items={items} isRequired />
        <button type="submit">Send</button>
        <button type="reset">Clear</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(screen.getAllByText(REQUIRED)).toHaveLength(5);
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it('with validationBehavior="native" blocks submission and shows each required text once', async () => {
    render(<Form behavior="native" />);
    const form = screen.getByRole("form", { name: "Signup" });
    const onSubmit = vi.fn();
    form.addEventListener("submit", onSubmit);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getAllByText(REQUIRED)).toHaveLength(5);
    expect(within(form).queryByText(/Constraints not satisfied|Please fill/)).toBeNull();
    await userEvent.type(screen.getByRole("textbox", { name: /Name/ }), "Ada");
    expect(screen.getAllByText(REQUIRED)).toHaveLength(4);
  });
});

describe("app-driven changes (web)", () => {
  it("does not mark fields the app clears in its submit handler", async () => {
    function App() {
      const [name, setName] = useState("Ada");
      const [agree, setAgree] = useState(true);
      return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setName("");
            setAgree(false);
          }}
        >
          <TextFieldPlayful label="Name" isRequired value={name} onChange={setName} />
          <CheckboxPlayful label="Agree" isRequired isSelected={agree} onChange={setAgree} />
          <button type="submit">Send</button>
        </form>
      );
    }
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByRole("textbox", { name: /Name/ })).toHaveValue("");
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("does not mark a field a Clear button empties after the user left it filled", async () => {
    function App() {
      const [name, setName] = useState("");
      return (
        <>
          <TextFieldPlayful label="Name" isRequired value={name} onChange={setName} />
          <button type="button" onClick={() => setName("")}>
            Clear
          </button>
        </>
      );
    }
    render(<App />);
    await userEvent.type(screen.getByRole("textbox", { name: /Name/ }), "Ada");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("never marks a read-only required field", async () => {
    render(<TextFieldPlayful label="Name" isRequired isReadOnly />);
    await userEvent.tab();
    expect(screen.getByRole("textbox", { name: /Name/ })).toHaveFocus();
    await userEvent.tab();
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("does not mark a field disabled at submit once it is enabled", async () => {
    function App() {
      const [disabled, setDisabled] = useState(true);
      return (
        <form onSubmit={(e) => e.preventDefault()}>
          <TextFieldPlayful label="Name" isRequired isDisabled={disabled} />
          <button type="submit">Send</button>
          <button type="button" onClick={() => setDisabled(false)}>
            Enable
          </button>
        </form>
      );
    }
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await userEvent.click(screen.getByRole("button", { name: "Enable" }));
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("keeps the error when a failed submit disables the fields and enables them again", async () => {
    function App() {
      const [pending, setPending] = useState(false);
      return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPending(true);
          }}
        >
          <TextFieldPlayful label="Name" isRequired isDisabled={pending} />
          <button type="submit">Send</button>
          <button type="button" onClick={() => setPending(false)}>
            Fail
          </button>
        </form>
      );
    }
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Fail" }));
    expect(screen.getByText(REQUIRED)).toBeInTheDocument();
  });
});
