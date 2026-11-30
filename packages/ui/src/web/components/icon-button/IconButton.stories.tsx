import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton";

const meta = { title: "Components/IconButton" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<IconButton aria-label="Open project" size="sm">↗</IconButton>),
};
