import type { ComponentDoc } from "../../types";

export const mediaUploadFieldComponentDoc: ComponentDoc = {
  slug: "media-upload-field", title: "MediaUploadField", category: "Forms & Controls",
  description: "A dropzone with previews, removal, ordering, progress, errors, and retry; the app supplies upload behavior.",
  importCode: `import { MediaUploadField } from "@swirski/ui";`,
  usageCode: `<MediaUploadField label="Photos" onUpload={async (file, { signal, onProgress }) => upload(file, { signal, onProgress })} />`,
  props: [
    { name: "label", type: "string", required: true, description: "Accessible field label." },
    { name: "onUpload", type: "MediaUploadCallback", description: "Uploads a file and resolves to its URL." },
    { name: "renderPreview", type: "(item, index) => ReactNode", description: "Overrides preview rendering." },
    { name: "value / defaultValue", type: "MediaUploadItem[]", description: "Controlled or initial media items." },
    { name: "maxFiles / maxSize", type: "number", description: "Client-side selection limits." },
  ],
};
