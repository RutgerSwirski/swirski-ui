"use client";

import { MultiSelect } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const multiSelectPlayground: PlaygroundDefinition = {
  controls: [{ name: "required", label: "Required", type: "boolean", defaultValue: false }],
  render: ({ required }) => (<form onSubmit={(event) => event.preventDefault()}>
    <MultiSelect required={Boolean(required)} aria-label="Materials" name="materials" options={[{ value: "linen", label: "Linen" }, { value: "wool", label: "Wool" }]} clearable selectionLimit={2} />
    <button type="submit">Validate</button>
    <button type="reset">Reset</button>
  </form>),
  getCode: ({ required }) => "<MultiSelect aria-label=\"Materials\" name=\"materials\" options={[{ value: \"linen\", label: \"Linen\" }, { value: \"wool\", label: \"Wool\" }]} clearable selectionLimit={2} />".replace("<MultiSelect ", required ? "<MultiSelect required " : "<MultiSelect "),
};
