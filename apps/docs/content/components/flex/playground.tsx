import { Flex } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const flexPlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Direction", type: "select", defaultValue: "row", options: ["row","column"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<Flex direction={choice === "column" ? "column" : "row"} gap="md"><span>Projects</span><span>Filters</span></Flex>);
  },
  getCode: ({ choice }) => `<Flex direction="${choice}" gap="md"><span>Projects</span><span>Filters</span></Flex>`,
};
