import type { ComponentDoc } from "../../types";

export const viewportVideoComponentDoc: ComponentDoc = {
  slug: "viewport-video", title: "ViewportVideo", category: "Media",
  description: "Loads near the viewport, pauses offscreen, and exposes controls instead of autoplay when reduced motion is preferred.",
  importCode: `import { ViewportVideo } from "@swirski/ui";`,
  usageCode: `<ViewportVideo src="/studio-loop.mp4" poster="/studio-loop.jpg" loop />`,
  props: [
    { name: "src", type: "string", required: true, description: "Deferred video URL." },
    { name: "autoplay", type: "boolean", defaultValue: "true", description: "Attempts muted playback only when motion preferences allow it." },
    { name: "rootMargin", type: "string", defaultValue: '"200px 0px"', description: "Distance from the viewport at which the source loads." },
    { name: "...videoProps", type: "VideoHTMLAttributes<HTMLVideoElement>", description: "Forwarded native video attributes." },
  ],
};
