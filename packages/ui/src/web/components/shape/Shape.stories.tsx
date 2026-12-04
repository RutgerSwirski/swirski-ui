import type { Meta, StoryObj } from "@storybook/react-vite";
import { Shape } from "./Shape";
const meta = {
  title: "Components/Shape",
  component: Shape,
  args: { type: "star", tone: "yellow" },
} satisfies Meta<typeof Shape>;
export default meta;
export const Collection: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {(
        [
          "star",
          "asterisk",
          "circle",
          "diamond",
          "cross",
          "arrow",
          "lightning",
          "sparkle",
        ] as const
      ).map((type) => (
        <Shape key={type} type={type} label={type} />
      ))}
    </div>
  ),
};
