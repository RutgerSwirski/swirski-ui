import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "./EmptyState";

const meta = { title: "Components/EmptyState" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<EmptyState><EmptyStateIcon>◇</EmptyStateIcon><EmptyStateTitle>No projects yet</EmptyStateTitle><EmptyStateActions>Try another filter</EmptyStateActions><EmptyStateDescription>Change your filters or create a project.</EmptyStateDescription></EmptyState>),
};
