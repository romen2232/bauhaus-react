import { ButtonSwiss, SelectSwiss } from "bauhaus-react";
import { LOOKS, useLook, type Look } from "../look/LookContext";
import { useRemix } from "../look/MixContext";

const ITEMS = LOOKS.map((id) => ({ id, label: id[0]!.toUpperCase() + id.slice(1) }));

/** Header select that switches the whole site between Mix, Playful, Swiss and Soft. */
export function LookSelect() {
  const { look, setLook } = useLook();
  return (
    <SelectSwiss
      label="Look"
      hideLabel
      items={ITEMS}
      selectedKey={look}
      onSelectionChange={(key) => {
        if (key) setLook(key as Look);
      }}
      className="w-[5.25rem] sm:w-36"
    />
  );
}

/** Header button that deals the landing screens a new arrangement of looks. Icon only below md. */
export function RemixButton() {
  const remix = useRemix();
  return (
    <ButtonSwiss variant="outline" size="sm" className="px-2 md:px-4" title="Remix" onClick={remix}>
      <span aria-hidden="true">{"\u21bb"}</span>
      <span className="sr-only md:not-sr-only">Remix</span>
    </ButtonSwiss>
  );
}
