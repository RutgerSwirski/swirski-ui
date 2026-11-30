import type { Meta, StoryObj } from "@storybook/react-vite";
import { Box } from "./Box";

const meta = { title: "Components/Box" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<Box padding="sm" background="var(--sw-color-surface)" border="1px solid var(--sw-color-border)">Project notes</Box>),
};
