import { Inline } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const inlinePlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Spacing", type: "select", defaultValue: "xs", options: ["xs","sm","md"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<Inline gap={choice} wrap><span>Draft</span><span>Preview</span></Inline>);
  },
  getCode: ({ choice }) => `<Inline gap="${choice}" wrap><span>Draft</span><span>Preview</span></Inline>`,
};
