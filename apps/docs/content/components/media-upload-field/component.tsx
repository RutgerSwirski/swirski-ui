import type { ComponentDoc } from "../../types";

export const mediaUploadFieldComponentDoc: ComponentDoc = {
  slug: "media-upload-field", title: "MediaUploadField", category: "Forms & Controls",
  description: "A dropzone with previews, removal, ordering, progress, errors, and retry; the app supplies upload behavior.",
  importCode: `import { MediaUploadField } from "@swirski/ui";`,
  usageCode: `<MediaUploadField label="Photos" onUpload={async (file, { signal, onProgress }) => upload(file, { signal, onProgress })} />`,
  compositionCode: `// accept is a client-side filter. Validate type and size again on the server.
// In controlled mode, return proposed items in value to start uploads.
// Generated previews are available in renderPreview and released after removal.
// Manage the lifetime of any preview URLs you supply yourself.
<MediaUploadField label="Cover image" name="cover" accept=".jpg,image/png"
  multiple={false} maxFiles={1} value={items} onValueChange={setItems}
  onUpload={upload} />`,
  props: [
    { name: "label", type: "string", required: true, description: "Accessible field label." },
    { name: "onUpload", type: "MediaUploadCallback", description: "Uploads a file and resolves to its URL." },
    { name: "renderPreview", type: "(item, index) => ReactNode", description: "Overrides preview rendering." },
    { name: "value / defaultValue", type: "MediaUploadItem[]", description: "Controlled or initial items. Keep each accepted proposal’s id and File when updating value. Rejected proposals do not allocate previews or start uploads." },
    { name: "maxFiles / maxSize", type: "number", description: "Client-side selection limits." },
    { name: "disabled", type: "boolean", description: "Blocks selection, drop, retry, removal and ordering. Disabled fields omit their URLs from form data. Uploads already running may finish." },
  ],
};
