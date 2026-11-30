import { KeyValueItem, KeyValueList } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const keyValueListComponentDoc: ComponentDoc = {
  slug: "key-value-list", title: "KeyValueList", category: "Data Display",
  description: "A semantic description list for stacked or aligned labeled values.",
  importCode: `import { KeyValueItem, KeyValueList } from "@swirski/ui";`,
  usageCode: `<KeyValueList layout="aligned"><KeyValueItem label="Year" value="2026" /></KeyValueList>`,
  preview: <KeyValueList layout="aligned"><KeyValueItem label="Year" value="2026" /><KeyValueItem label="Material" value="Deadstock denim" /></KeyValueList>,
  props: [
    { name: "layout", type: '"stacked" | "aligned"', defaultValue: '"stacked"', description: "Controls label and value alignment." },
    { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Sets the value text size." },
    { name: "tone", type: '"default" | "muted"', defaultValue: '"default"', description: "Sets the foreground tone for values." },
    { name: "label / value", type: "ReactNode", required: true, description: "KeyValueItem content." },
  ],
};
