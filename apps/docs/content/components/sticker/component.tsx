import { Sticker } from "@swirski/ui";
import type { ComponentDoc } from "../../types";
export const stickerComponentDoc: ComponentDoc = {
  slug: "sticker",
  title: "Sticker",
  description:
    "A server-rendered graphic label with shape-aware outlines, stamp treatments and hard shadows.",
  category: "Visual Effects",
  importCode: `import { Sticker } from "@swirski/ui";`,
  usageCode: `<Sticker shape="starburst" tone="yellow" rotation={-12}>NEW!</Sticker>`,
  preview: (
    <Sticker shape="starburst" rotation={-8}>
      New!
    </Sticker>
  ),
  props: [
    {
      name: "shape",
      type: '"rectangle" | "circle" | "starburst" | "scalloped" | "polygon"',
      defaultValue: '"rectangle"',
      description: "Printed-label geometry.",
    },
    {
      name: "variant",
      type: '"solid" | "outline" | "stamp"',
      defaultValue: '"solid"',
      description: "Fill and border treatment.",
    },
    {
      name: "rotation",
      type: "number",
      defaultValue: "0",
      description: "Rotation in degrees.",
    },
    {
      name: "withShadow",
      type: "boolean",
      defaultValue: "true",
      description: "Adds a shape-following hard shadow.",
    },
  ],
};
