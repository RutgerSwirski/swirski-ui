import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavigationGroup, NavigationItem } from "./NavigationGroup";

const meta = {
  title: "Components/NavigationGroup",
  component: NavigationGroup,
} satisfies Meta<typeof NavigationGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: {
    "aria-label": "Catalogue views",
    children: (
      <>
        <NavigationItem href="?status=all" active>All</NavigationItem>
        <NavigationItem href="?status=available">Available</NavigationItem>
        <NavigationItem href="?status=archive">Archive</NavigationItem>
      </>
    ),
  },
};

export const Vertical: Story = {
  args: {
    ...Horizontal.args,
    orientation: "vertical",
  },
};
