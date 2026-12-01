import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkPagination } from "./LinkPagination";
import { Pagination } from "./Pagination";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  args: { page: 2, total: 4 },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Links: Story = {
  render: () => (
    <LinkPagination
      page={2}
      ellipses
      links={{
        previous: { href: "?page=1" },
        pages: [
          { page: 1, href: "?page=1" },
          { page: 2, href: "?page=2" },
          { page: 8, href: "?page=8" },
        ],
        next: { href: "?page=3" },
      }}
    />
  ),
};
