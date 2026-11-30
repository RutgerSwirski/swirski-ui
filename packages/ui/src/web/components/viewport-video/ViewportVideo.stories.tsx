import type { Meta, StoryObj } from "@storybook/react-vite";
import { ViewportVideo } from "./ViewportVideo";

const meta = {
  title: "Components/ViewportVideo",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <ViewportVideo src="https://res.cloudinary.com/dsfmdlng2/video/upload/c_limit,w_720,q_auto,vc_h264/v1774709943/cutting-projector_ukavho.mp4" className="aspect-video max-w-md" autoplay={false} loop aria-label="Cutting table demonstration" />
  ),
};
