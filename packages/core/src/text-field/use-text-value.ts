import { useControlledState } from "react-stately/useControlledState";

/** The text of a field: controlled by `value`, or held here from `defaultValue`. `onChange` reports every change. */
export function useTextValue(o: { value?: string; defaultValue?: string; onChange?: (v: string) => void }): [string, (v: string) => void] {
  const [value, setValue] = useControlledState<string>(o.value, o.defaultValue ?? "", o.onChange);
  return [value, setValue];
}
