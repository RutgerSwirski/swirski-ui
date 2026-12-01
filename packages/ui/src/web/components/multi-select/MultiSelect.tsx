"use client";

import { forwardRef, useState } from "react";
import { useControllableState } from "../../hooks/use-controllable-state";
import { SelectionInput, type SelectionInputProps } from "../combobox/SelectionInput";

const empty: readonly string[] = [];

export type MultiSelectProps = SelectionInputProps & {
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: readonly string[]) => void;
  selectionLimit?: number;
};

export const MultiSelect = /* @__PURE__ */ forwardRef<HTMLInputElement, MultiSelectProps>(
  function MultiSelect({ value, defaultValue = empty, onValueChange, selectionLimit, ...props }, ref) {
    const [initial] = useState(() => [...defaultValue] as readonly string[]);
    const [selected, setSelected] = useControllableState({ value, defaultValue: initial, onChange: onValueChange });
    return <SelectionInput {...props} multiple inputRef={ref} selection={[...new Set(selected)]}
      selectionLimit={selectionLimit} onSelection={setSelected}
      onReset={() => { if (value === undefined) setSelected(initial); }} />;
  },
);
