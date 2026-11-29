import { TagPicker } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const tagPickerPlayground: PlaygroundDefinition = {
  controls: [
    { name: "label", label: "Label", type: "text", defaultValue: "Materials" },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (values) => (
    <TagPicker name="materials" label={String(values.label)} disabled={Boolean(values.disabled)} suggestions={["Denim", "Canvas", "Cotton"]} />
  ),
  getCode: (values) => `<TagPicker name="materials" label=${JSON.stringify(values.label)} disabled={${Boolean(values.disabled)}} suggestions={["Denim", "Canvas", "Cotton"]} />`,
};
