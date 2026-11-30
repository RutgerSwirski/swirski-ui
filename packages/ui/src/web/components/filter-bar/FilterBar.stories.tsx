import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterBar } from "./FilterBar";

const meta = {
  title: "Components/FilterBar",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <FilterBar search={<input aria-label="Search projects" />} defaultExpanded><select aria-label="Status"><option>All projects</option><option>Published</option></select></FilterBar>
  ),
};
