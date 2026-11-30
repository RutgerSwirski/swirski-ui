import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spacer } from "./Spacer";

const meta = { title: "Components/Spacer" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<div className="flex min-w-52"><span>Leading</span><Spacer  /><span>Trailing</span></div>),
};
