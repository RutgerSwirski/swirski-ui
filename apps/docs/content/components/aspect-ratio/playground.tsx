import { AspectRatio } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const aspectRatioPlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Ratio", type: "select", defaultValue: "16 / 9", options: ["16 / 9","4 / 3","1 / 1"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<AspectRatio ratio={choice} className="w-48 bg-[var(--sw-color-paper)]"><span>Project preview</span></AspectRatio>);
  },
  getCode: ({ choice }) => `<AspectRatio ratio="${choice}"><span>Project preview</span></AspectRatio>`,
};
