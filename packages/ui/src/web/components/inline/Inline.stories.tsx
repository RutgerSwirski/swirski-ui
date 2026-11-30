import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inline } from "./Inline";

const meta = { title: "Components/Inline" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<Inline gap="xs" wrap><span>Draft</span><span>Preview</span></Inline>),
};
