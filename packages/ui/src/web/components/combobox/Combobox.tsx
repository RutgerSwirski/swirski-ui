"use client";

import { forwardRef, useState } from "react";
import { useControllableState } from "../../hooks/use-controllable-state";
import { SelectionInput, type SelectionInputProps } from "./SelectionInput";

export type ComboboxProps = SelectionInputProps & {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

export const Combobox = /* @__PURE__ */ forwardRef<HTMLInputElement, ComboboxProps>(
  function Combobox({ value, defaultValue = null, onValueChange, ...props }, ref) {
    const [initial] = useState(defaultValue);
    const [selected, setSelected] = useControllableState({ value, defaultValue: initial, onChange: onValueChange });
    return <SelectionInput {...props} inputRef={ref} selection={selected === null ? [] : [selected]}
      onSelection={(next) => setSelected(next[0] ?? null)}
      onReset={() => { if (value === undefined) setSelected(initial); }} />;
  },
);
