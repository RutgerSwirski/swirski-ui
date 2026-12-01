"use client";

import { Combobox } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const comboboxPlayground: PlaygroundDefinition = {
  controls: [{ name: "required", label: "Required", type: "boolean", defaultValue: false }],
  render: ({ required }) => (<form onSubmit={(event) => event.preventDefault()}>
    <Combobox required={Boolean(required)} aria-label="Material" name="material" options={[{ value: "linen", label: "Linen" }, { value: "wool", label: "Wool" }]} clearable />
    <button type="submit">Validate</button>
    <button type="reset">Reset</button>
  </form>),
  getCode: ({ required }) => "<Combobox aria-label=\"Material\" name=\"material\" options={[{ value: \"linen\", label: \"Linen\" }, { value: \"wool\", label: \"Wool\" }]} clearable />".replace("<Combobox ", required ? "<Combobox required " : "<Combobox "),
};
