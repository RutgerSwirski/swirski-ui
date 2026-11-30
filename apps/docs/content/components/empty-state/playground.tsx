import { EmptyState, EmptyStateIcon, EmptyStateTitle, EmptyStateDescription } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const emptyStatePlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Heading", type: "select", defaultValue: "No projects yet", options: ["No projects yet","No matching projects"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<EmptyState><EmptyStateIcon>◇</EmptyStateIcon><EmptyStateTitle>{choice}</EmptyStateTitle><EmptyStateDescription>Change your filters or create a project.</EmptyStateDescription></EmptyState>);
  },
  getCode: ({ choice }) => `<EmptyState><EmptyStateTitle>{${JSON.stringify(choice)}}</EmptyStateTitle></EmptyState>`,
};
