import { CheckboxSoft, CheckboxSwiss, SelectSoft, SelectSwiss, TextFieldSoft, TextFieldSwiss } from "bauhaus-react";
import { useLook } from "../look/LookContext";
import { surfaceRadius } from "../look/surfaceRadius";
import type { Control, PlaygroundValues } from "./registry/types";

type Props = {
  controls: Control[];
  values: PlaygroundValues;
  onChange: (prop: string, value: string | boolean) => void;
};

/** Soft view gets Soft controls; Mix, Playful and Swiss keep the sharp Swiss ones. */
const KIT = {
  soft: { Checkbox: CheckboxSoft, Select: SelectSoft, TextField: TextFieldSoft },
  swiss: { Checkbox: CheckboxSwiss, Select: SelectSwiss, TextField: TextFieldSwiss },
} as const;

/** Controls for the page's most useful props; every visible look row re-renders live. */
export function Playground({ controls, values, onChange }: Props) {
  const { look } = useLook();
  const { Checkbox, Select, TextField } = KIT[look === "soft" ? "soft" : "swiss"];
  return (
    <div data-testid="playground" className={`flex flex-wrap items-end gap-6 border border-bh-ink p-4 ${surfaceRadius(look)}`}>
      {controls.map((c) => {
        if (c.kind === "boolean") {
          return (
            <Checkbox key={c.prop} label={c.prop} isSelected={Boolean(values[c.prop])} onChange={(v) => onChange(c.prop, v)} />
          );
        }
        if (c.kind === "select") {
          return (
            <Select
              key={c.prop}
              label={c.prop}
              items={(c.options ?? []).map((id) => ({ id, label: id }))}
              selectedKey={String(values[c.prop])}
              onSelectionChange={(k) => k && onChange(c.prop, k)}
              className="w-44"
            />
          );
        }
        return <TextField key={c.prop} label={c.prop} value={String(values[c.prop] ?? "")} onChange={(v) => onChange(c.prop, v)} />;
      })}
    </div>
  );
}
