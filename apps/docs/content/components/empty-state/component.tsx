import type { ComponentDoc } from "../../types";

export const emptyStateComponentDoc: ComponentDoc = {
  slug: "empty-state",
  title: "EmptyState",
  category: "Feedback",
  description: "Composable message and actions for empty or unavailable content.",
  importCode: "import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle, Button } from \"@swirski/ui\";",
  usageCode: "<EmptyState><EmptyStateIcon>◇</EmptyStateIcon><EmptyStateTitle>No projects yet</EmptyStateTitle><EmptyStateDescription>Change your filters or create a project.</EmptyStateDescription></EmptyState>",
  compositionCode: "<EmptyState><EmptyStateIcon>◇</EmptyStateIcon><EmptyStateTitle>No projects yet</EmptyStateTitle><EmptyStateDescription>Create a project to get started.</EmptyStateDescription><EmptyStateActions><Button>Create project</Button></EmptyStateActions></EmptyState>",
};
