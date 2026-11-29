import { MediaUploadField } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const mediaUploadFieldPlayground: PlaygroundDefinition = {
  controls: [
    { name: "multiple", label: "Allow multiple", type: "boolean", defaultValue: true },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (values) => (
    <MediaUploadField label="Photos" multiple={Boolean(values.multiple)} disabled={Boolean(values.disabled)} hint="Files stay in this browser preview." />
  ),
  getCode: (values) => `<MediaUploadField label="Photos" multiple={${Boolean(values.multiple)}} disabled={${Boolean(values.disabled)}} />`,
};
