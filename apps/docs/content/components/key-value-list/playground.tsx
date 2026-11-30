import { KeyValueList, KeyValueItem, type KeyValueListProps } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const keyValueListPlayground: PlaygroundDefinition = {
  controls: [
    { name: "aligned", label: "Align columns", type: "boolean", defaultValue: true },
    { name: "size", label: "Size", type: "select", options: ["sm", "md", "lg"], defaultValue: "md" },
    { name: "muted", label: "Muted values", type: "boolean", defaultValue: false },
  ],
  render: (values) => (
    <KeyValueList className="w-full" layout={values.aligned ? "aligned" : "stacked"} size={values.size as KeyValueListProps["size"]} tone={values.muted ? "muted" : "default"}>
      <KeyValueItem label="Material" value="Deadstock denim" />
      <KeyValueItem label="Year" value="2026" />
    </KeyValueList>
  ),
  getCode: (values) => `<KeyValueList layout="${values.aligned ? "aligned" : "stacked"}" size="${values.size}" tone="${values.muted ? "muted" : "default"}">\n  <KeyValueItem label="Material" value="Deadstock denim" />\n  <KeyValueItem label="Year" value="2026" />\n</KeyValueList>`,
};
