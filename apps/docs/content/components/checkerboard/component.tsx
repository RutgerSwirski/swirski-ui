import { Checkerboard } from "@swirski/ui";
import type { ComponentDoc } from "../../types";
export const checkerboardComponentDoc: ComponentDoc = {
  slug: "checkerboard",
  title: "Checkerboard",
  description:
    "A theme-aware repeating checkerboard layer for graphic surfaces.",
  category: "Visual Effects",
  importCode: `import { Checkerboard } from "@swirski/ui";`,
  usageCode: `<Checkerboard className="inset-0" size={24} opacity={0.1} />`,
  preview: (
    <div className="relative h-52 overflow-hidden bg-[var(--sw-color-surface)] text-[var(--sw-color-ink)]">
      <Checkerboard className="inset-0" opacity={0.18} />
    </div>
  ),
  props: [
    {
      name: "size",
      type: "number | string",
      defaultValue: "24",
      description: "Tile size.",
    },
    {
      name: "color",
      type: "string",
      defaultValue: '"currentColor"',
      description: "Checker colour. Inherits the surrounding text colour by default.",
    },
    {
      name: "opacity",
      type: "CSSProperties['opacity']",
      defaultValue: "0.1",
      description: "Layer opacity.",
    },
  ],
};
