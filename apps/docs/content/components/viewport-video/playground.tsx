import { ViewportVideo } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

const sampleVideo = "https://res.cloudinary.com/dsfmdlng2/video/upload/c_limit,w_720,q_auto,vc_h264/v1774709943/cutting-projector_ukavho.mp4";

export const viewportVideoPlayground: PlaygroundDefinition = {
  controls: [
    { name: "autoplay", label: "Autoplay", type: "boolean", defaultValue: false },
    { name: "loop", label: "Loop", type: "boolean", defaultValue: false },
  ],
  render: (values) => (
    <ViewportVideo className="aspect-video w-full bg-black" src={sampleVideo} autoplay={Boolean(values.autoplay)} loop={Boolean(values.loop)} aria-label="Cutting table demonstration" />
  ),
  getCode: (values) => `<ViewportVideo src=${JSON.stringify(sampleVideo)} autoplay={${Boolean(values.autoplay)}} loop={${Boolean(values.loop)}} aria-label="Cutting table demonstration" />`,
};
