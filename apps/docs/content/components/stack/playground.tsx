import { Stack } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const stackPlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Spacing", type: "select", defaultValue: "sm", options: ["sm","md","lg"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<Stack gap={choice} align="stretch"><strong>Account</strong><span>Manage your profile</span></Stack>);
  },
  getCode: ({ choice }) => `<Stack gap="${choice}"><strong>Account</strong><span>Manage your profile</span></Stack>`,
};
