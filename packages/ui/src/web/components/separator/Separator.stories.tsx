import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "./Separator";

const meta = {
  title: "Components/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>;
export default meta;

export const GraphicTreatments: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-6">
      {(
        ["solid", "dashed", "double", "zigzag", "hazard", "stitch"] as const
      ).map((variant) => (
        <div key={variant}>
          {variant}
          <Separator variant={variant} size="lg" />
        </div>
      ))}
    </div>
  ),
};
