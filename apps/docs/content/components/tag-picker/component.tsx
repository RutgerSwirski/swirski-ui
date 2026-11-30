import { TagPicker } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const tagPickerComponentDoc: ComponentDoc = {
  slug: "tag-picker", title: "TagPicker", category: "Forms & Controls",
  description: "A searchable multi-value field that prevents duplicates and submits one native input per tag.",
  importCode: `import { TagPicker } from "@swirski/ui";`,
  usageCode: `<TagPicker name="materials" label="Materials" suggestions={["Denim", "Canvas"]} />`,
  preview: <TagPicker name="demo-tags" label="Materials" suggestions={["Denim", "Canvas", "Cotton"]} />,
  props: [
    { name: "name", type: "string", required: true, description: "Native form field name repeated for each tag." },
    { name: "label", type: "string", required: true, description: "Accessible label." },
    { name: "suggestions", type: "string[]", description: "Searchable suggested values." },
    { name: "value / defaultValue", type: "string[]", description: "Controlled or initial tags. A native form reset clears the query and restores uncontrolled tags to their initial value. Controlled tags remain owned by the application." },
    { name: "disabled", type: "boolean", description: "Disables editing and omits the tags from form data." },
  ],
};
