import { Button, TagPicker } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const tagPickerPlayground: PlaygroundDefinition = {
  controls: [
    { name: "label", label: "Label", type: "text", defaultValue: "Materials" },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (values) => (
    <form className="grid gap-4" onSubmit={(event) => event.preventDefault()}>
      <TagPicker name="materials" label={String(values.label)} disabled={Boolean(values.disabled)} defaultValue={["Denim"]} suggestions={["Denim", "Canvas", "Cotton"]} />
      <Button type="reset" size="sm" variant="outline" className="justify-self-start">Reset tags</Button>
    </form>
  ),
  getCode: (values) => `<form>
  <TagPicker name="materials" label=${JSON.stringify(values.label)} disabled={${Boolean(values.disabled)}} defaultValue={["Denim"]} suggestions={["Denim", "Canvas", "Cotton"]} />
  <Button type="reset" size="sm" variant="outline">Reset tags</Button>
</form>`,
};
