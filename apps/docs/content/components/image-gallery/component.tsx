import { ImageGallery } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const imageGalleryComponentDoc: ComponentDoc = {
  slug: "image-gallery", title: "ImageGallery", category: "Media",
  description: "A controlled or uncontrolled thumbnail gallery with a keyboard lightbox and optional zoom.",
  importCode: `import { ImageGallery } from "@swirski/ui";`,
  usageCode: `<ImageGallery items={images} renderImage={({ item }) => <Image src={item.src} alt={item.alt} fill />} />`,
  preview: <ImageGallery items={["Front", "Back", "Detail"]} renderImage={({ item }) => <span className="flex h-full min-h-32 items-center justify-center bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)] font-black uppercase">{item}</span>} />,
  props: [
    { name: "items", type: "T[]", required: true, description: "Application-owned image records." },
    { name: "renderImage", type: "(args) => ReactNode", required: true, description: "Render passive media with appropriate alternate text. Gallery and thumbnail previews are inside buttons, so links, inputs, and media controls are unsupported." },
    { name: "index / defaultIndex", type: "number", description: "Controlled or initial active image. Indices are clamped to the current collection. Fullscreen closes if the collection becomes empty." },
    { name: "open / defaultOpen", type: "boolean", description: "Controlled or initial lightbox state." },
    { name: "zoom", type: "boolean", defaultValue: "false", description: "Enables fullscreen zoom. Tab to the zoomed image and use arrow keys to pan, or drag it with a pointer." },
  ],
};
