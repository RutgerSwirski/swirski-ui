import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkerboard } from "./Checkerboard";
const meta = {
  title: "Components/Checkerboard",
  component: Checkerboard,
} satisfies Meta<typeof Checkerboard>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="relative h-72 overflow-hidden bg-[var(--sw-color-surface)] text-[var(--sw-color-ink)]">
      <Checkerboard {...args} className="inset-0" opacity={0.22} />
    </div>
  ),
};
