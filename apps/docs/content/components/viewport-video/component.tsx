import type { ComponentDoc } from "../../types";

export const viewportVideoComponentDoc: ComponentDoc = {
  slug: "viewport-video", title: "ViewportVideo", category: "Media",
  description: "Loads near the viewport and pauses offscreen. Native playback controls remain available during autoplay, and a deliberate pause persists when scrolling out of and back into view.",
  importCode: `import { ViewportVideo } from "@swirski/ui";`,
  usageCode: `<ViewportVideo src="/studio-loop.mp4" poster="/studio-loop.jpg" loop />`,
  props: [
    { name: "src", type: "string", required: true, description: "Deferred video URL." },
    { name: "autoplay", type: "boolean", defaultValue: "true", description: "Attempts muted playback only when motion preferences allow it." },
    { name: "rootMargin", type: "string", defaultValue: '"200px 0px"', description: "Distance from the viewport at which the source loads." },
    { name: "controls", type: "boolean", description: "Native controls are available during autoplay and manual playback, even if controls is false. To opt out of the fallback after a rejected autoplay attempt, set showControlsOnAutoplayFailure to false." },
    { name: "...videoProps", type: "VideoHTMLAttributes<HTMLVideoElement>", description: "Forwarded native video attributes." },
  ],
};
