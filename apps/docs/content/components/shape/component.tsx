import { Shape } from "@swirski/ui";
import type { ComponentDoc } from "../../types";
export const shapeComponentDoc: ComponentDoc = {
  slug: "shape",
  title: "Shape",
  description:
    "A compact set of deliberately graphic SVG decorations rather than interface icons.",
  category: "Visual Effects",
  importCode: `import { Shape } from "@swirski/ui";`,
  usageCode: `<Shape type="lightning" size={80} tone="red" />`,
  preview: (
    <div className="flex gap-5">
      <Shape type="star" />
      <Shape type="lightning" tone="red" />
      <Shape type="sparkle" tone="blue" />
    </div>
  ),
  props: [
    {
      name: "type",
      type: '"star" | "asterisk" | "circle" | "diamond" | "cross" | "arrow" | "lightning" | "sparkle"',
      required: true,
      description: "Graphic geometry.",
    },
    {
      name: "label",
      type: "string",
      description:
        "Makes a meaningful shape an accessible image; otherwise it is decorative.",
    },
    {
      name: "withShadow",
      type: "boolean",
      defaultValue: "false",
      description: "Adds a hard offset drop shadow.",
    },
  ],
};
