"use client";

import { NumberInput } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const numberInputPlayground: PlaygroundDefinition = {
  controls: [{ name: "required", label: "Required", type: "boolean", defaultValue: false }],
  render: ({ required }) => (<form onSubmit={(event) => event.preventDefault()}>
    <NumberInput required={Boolean(required)} aria-label="Weight in kilograms" name="weight" min={-10} max={10} step={0.1} precision={1} steppers />
    <button type="submit">Validate</button>
    <button type="reset">Reset</button>
  </form>),
  getCode: ({ required }) => "<NumberInput aria-label=\"Weight in kilograms\" name=\"weight\" min={-10} max={10} step={0.1} precision={1} steppers />".replace("<NumberInput ", required ? "<NumberInput required " : "<NumberInput "),
};
