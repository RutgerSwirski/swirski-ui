import { Box } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const boxPlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Spacing", type: "select", defaultValue: "sm", options: ["sm","md","lg"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<Box padding={choice} background="var(--sw-color-surface)" border="1px solid var(--sw-color-border)">Project notes</Box>);
  },
  getCode: ({ choice }) => `<Box padding="${choice}" background="var(--sw-color-surface)">Project notes</Box>`,
};
