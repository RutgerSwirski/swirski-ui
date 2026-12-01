import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";

const meta = { title: "Components/Skeleton" } satisfies Meta;
export default meta;

export const ProductPlaceholder: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-xs gap-3" aria-busy="true" aria-label="Loading product">
      <Skeleton variant="image" aria-hidden="true" />
      <Skeleton variant="text" size="sm" className="w-3/4" aria-hidden="true" />
      <Skeleton variant="text" size="sm" className="w-1/2" aria-hidden="true" />
    </div>
  ),
};
