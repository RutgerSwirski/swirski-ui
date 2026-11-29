import { ImageGallery } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const imageGalleryPlayground: PlaygroundDefinition = {
  controls: [
    { name: "thumbnails", label: "Show thumbnails", type: "boolean", defaultValue: true },
    { name: "zoom", label: "Enable zoom", type: "boolean", defaultValue: true },
  ],
  render: (values) => (
    <ImageGallery items={["Front", "Back", "Detail"]} thumbnails={Boolean(values.thumbnails)} zoom={Boolean(values.zoom)} renderImage={({ item }) => <span className="grid h-full min-h-16 place-items-center bg-yellow-300 p-3 font-black text-black">{item}</span>} />
  ),
  getCode: (values) => `<ImageGallery items={["Front", "Back", "Detail"]} thumbnails={${Boolean(values.thumbnails)}} zoom={${Boolean(values.zoom)}} renderImage={({ item }) => <span>{item}</span>} />`,
};
