import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "./Stack";

const meta = { title: "Components/Stack" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<Stack gap="sm" align="stretch"><strong>Account</strong><span>Manage your profile</span></Stack>),
};
