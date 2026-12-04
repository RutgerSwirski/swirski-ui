import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sticker } from "./Sticker";

const meta = {
  title: "Components/Sticker",
  component: Sticker,
  args: { children: "One of one" },
} satisfies Meta<typeof Sticker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Shapes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-8">
      {(
        ["rectangle", "circle", "starburst", "scalloped", "polygon"] as const
      ).map((shape) => (
        <Sticker {...args} key={shape} shape={shape}>
          {shape}
        </Sticker>
      ))}
    </div>
  ),
};
export const Stamp: Story = {
  args: {
    shape: "circle",
    tone: "red",
    variant: "stamp",
    rotation: -8,
    withShadow: false,
  },
};
