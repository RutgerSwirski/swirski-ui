import { Title, Text } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const typographyPlayground: PlaygroundDefinition = {
  controls: [
    { name: "heading", label: "Heading", type: "text", defaultValue: "Made in the studio" },
    { name: "body", label: "Body", type: "text", defaultValue: "A closer look at the process." },
  ],
  render: (values) => (
    <div className="space-y-3"><Title order={2}>{String(values.heading)}</Title><Text>{String(values.body)}</Text></div>
  ),
  getCode: (values) => `<Title order={2}>{${JSON.stringify(values.heading)}}</Title>\n<Text>{${JSON.stringify(values.body)}}</Text>`,
};
