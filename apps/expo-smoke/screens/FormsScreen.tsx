import {
  CheckboxPlayful,
  CheckboxSoft,
  CheckboxSwiss,
  RadioGroupPlayful,
  RadioGroupSoft,
  RadioGroupSwiss,
  SelectPlayful,
  SelectSoft,
  SelectSwiss,
  SwitchPlayful,
  SwitchSoft,
  SwitchSwiss,
  TextAreaPlayful,
  TextAreaSoft,
  TextAreaSwiss,
  TextFieldPlayful,
  TextFieldSoft,
  TextFieldSwiss,
} from "bauhaus-react-native";
import { useState } from "react";
import { Stack } from "./shared";

const OPTIONS = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Gamma", isDisabled: true },
];
const ITEMS = [
  { id: "a", label: "Alpha" },
  { id: "b", label: "Beta" },
  { id: "c", label: "Gamma", isDisabled: true },
];

const LOOKS = [
  { name: "Playful", TextField: TextFieldPlayful, TextArea: TextAreaPlayful, Checkbox: CheckboxPlayful, Switch: SwitchPlayful, RadioGroup: RadioGroupPlayful, Select: SelectPlayful },
  { name: "Soft", TextField: TextFieldSoft, TextArea: TextAreaSoft, Checkbox: CheckboxSoft, Switch: SwitchSoft, RadioGroup: RadioGroupSoft, Select: SelectSoft },
  { name: "Swiss", TextField: TextFieldSwiss, TextArea: TextAreaSwiss, Checkbox: CheckboxSwiss, Switch: SwitchSwiss, RadioGroup: RadioGroupSwiss, Select: SelectSwiss },
] as const;

const FAIL = () => "Something is wrong";

/** Every form control in every look, in default, invalid, disabled and checked/selected states. */
export function FormsScreen() {
  const [text, setText] = useState("");
  const [key, setKey] = useState<string | null>(null);
  return (
    <>
      {LOOKS.map(({ name, TextField, TextArea, Checkbox, Switch, RadioGroup, Select }) => (
        <Stack key={name} title={`Forms ${name}`}>
          <TextField label="Name" description="As on your card" placeholder="Ada" />
          <TextField label="Email" type="email" isRequired isInvalid errorMessage="Enter a valid email" defaultValue="nope" />
          <TextField label="Password" type="password" defaultValue="secret" />
          <TextField label="Disabled" isDisabled defaultValue="Locked" />
          <TextField label="Validated" defaultValue="x" validate={FAIL} />
          <TextArea label="Notes" rows={3} placeholder="Say more" />
          <TextArea label="Notes invalid" isInvalid errorMessage="Too short" defaultValue="hi" />
          <TextArea label="Notes disabled" isDisabled defaultValue="Locked" />

          <Checkbox label="Checkbox" />
          <Checkbox label="Checkbox checked" defaultSelected />
          <Checkbox label="Checkbox indeterminate" isIndeterminate />
          <Checkbox label="Checkbox invalid" isInvalid errorMessage="Required" />
          <Checkbox label="Checkbox disabled" isDisabled />
          <Checkbox label="Checkbox disabled checked" isDisabled defaultSelected />

          <Switch label="Switch" />
          <Switch label="Switch on" defaultSelected />
          <Switch label="Switch invalid" isInvalid errorMessage="Must be on" />
          <Switch label="Switch disabled" isDisabled />

          <RadioGroup label="Radios" options={OPTIONS} />
          <RadioGroup label="Radios selected" options={OPTIONS} defaultValue="b" orientation="horizontal" />
          <RadioGroup label="Radios invalid" options={OPTIONS} isInvalid errorMessage="Pick one" />
          <RadioGroup label="Radios disabled" options={OPTIONS} isDisabled defaultValue="a" />

          <Select label="Select" items={ITEMS} />
          <Select label="Select selected" items={ITEMS} defaultSelectedKey="b" />
          <Select label="Select invalid" items={ITEMS} isInvalid errorMessage="Pick one" />
          <Select label="Select disabled" items={ITEMS} isDisabled />
        </Stack>
      ))}
      <Stack title="Controlled">
        <TextFieldPlayful label="Controlled text" value={text} onChange={setText} description={`Value: ${text || "(empty)"}`} />
        <SelectSoft label="Controlled select" items={ITEMS} selectedKey={key} onSelectionChange={setKey} description={`Key: ${key ?? "none"}`} />
      </Stack>
    </>
  );
}
