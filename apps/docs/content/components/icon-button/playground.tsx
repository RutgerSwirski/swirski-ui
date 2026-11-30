import { IconButton } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const iconButtonPlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Size", type: "select", defaultValue: "sm", options: ["sm","md","lg"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<IconButton aria-label="Open project" size={choice === "sm" ? "sm" : choice === "lg" ? "lg" : "md"}>↗</IconButton>);
  },
  getCode: ({ choice }) => `<IconButton aria-label="Open project" size="${choice}">↗</IconButton>`,
};
