import { ImageFrame, type ImageFrameProps } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const imageFramePlayground: PlaygroundDefinition = {
  controls: [
    { name: "caption", label: "Caption", type: "text", defaultValue: "Studio proof" },
    { name: "tone", label: "Tone", type: "select", defaultValue: "paper", options: ["paper", "white", "black"] },
    { name: "plain", label: "Plain frame", type: "boolean", defaultValue: false },
  ],
  render: (values) => {
    const tone = values.tone as ImageFrameProps["tone"];
    return (
      <ImageFrame caption={String(values.caption)} tone={tone} variant={values.plain ? "plain" : "default"} className="aspect-[4/3] w-full max-w-sm"><div className="grid h-full place-items-center font-black">STUDIO</div></ImageFrame>
    );
  },
  getCode: (values) => `<ImageFrame caption=${JSON.stringify(values.caption)} tone=${JSON.stringify(values.tone)} variant="${values.plain ? "plain" : "default"}">\n  <img src="/preview.jpg" alt="Studio proof" />\n</ImageFrame>`,
};
