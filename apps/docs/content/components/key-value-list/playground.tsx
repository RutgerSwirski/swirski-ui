import { KeyValueList, KeyValueItem } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const keyValueListPlayground: PlaygroundDefinition = {
  controls: [
    { name: "aligned", label: "Align columns", type: "boolean", defaultValue: true },
  ],
  render: (values) => (
    <KeyValueList className="w-full" layout={values.aligned ? "aligned" : "stacked"}><KeyValueItem label="Material" value="Deadstock denim" /><KeyValueItem label="Year" value="2026" /></KeyValueList>
  ),
  getCode: (values) => `<KeyValueList layout="${values.aligned ? "aligned" : "stacked"}">\n  <KeyValueItem label="Material" value="Deadstock denim" />\n  <KeyValueItem label="Year" value="2026" />\n</KeyValueList>`,
};
