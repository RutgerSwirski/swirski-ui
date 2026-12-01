import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterBar } from "./FilterBar";
import { NativeFilterBar } from "./NativeFilterBar";

const meta = {
  title: "Components/FilterBar",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <FilterBar search={<input aria-label="Search projects" />} defaultExpanded><select aria-label="Status"><option>All projects</option><option>Published</option></select></FilterBar>
  ),
};

export const NativeDisclosure: StoryObj<typeof meta> = {
  render: () => (
    <form method="get">
      <NativeFilterBar
        activeCount={1}
        clearHref="?"
        search={<input aria-label="Search projects" name="q" defaultValue="studio" />}
      >
        <select aria-label="Status" name="status" defaultValue="published">
          <option value="">All projects</option>
          <option value="published">Published</option>
        </select>
      </NativeFilterBar>
      <button type="submit">Apply filters</button>
    </form>
  ),
};
