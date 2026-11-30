import type { Meta, StoryObj } from "@storybook/react-vite";
import { AspectRatio } from "./AspectRatio";

const meta = { title: "Components/AspectRatio" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<AspectRatio ratio="16 / 9" className="w-48 bg-[var(--sw-color-paper)]"><span>Project preview</span></AspectRatio>),
};
