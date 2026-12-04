import type { Meta, StoryObj } from "@storybook/react-vite";
import { Halftone } from "./Halftone";
const meta = { title: "Components/Halftone", component: Halftone } satisfies Meta<
  typeof Halftone
>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="relative h-72 overflow-hidden bg-[var(--sw-color-yellow)] text-[var(--sw-color-on-yellow)]">
      <Halftone {...args} className="inset-0" opacity={0.45} />
    </div>
  ),
};
