import { Halftone } from "@swirski/ui";
import type { ComponentDoc } from "../../types";
export const halftoneComponentDoc: ComponentDoc = {
  slug: "halftone",
  title: "Halftone",
  description:
    "A staggered screen-print dot field with an optional density fade.",
  category: "Visual Effects",
  importCode: `import { Halftone } from "@swirski/ui";`,
  usageCode: `<Halftone className="inset-0" spacing={12} dotSize={4} opacity={0.2} />`,
  preview: (
    <div className="relative h-52 overflow-hidden bg-[#FFD400]">
      <Halftone className="inset-0" opacity={0.4} />
    </div>
  ),
  props: [
    {
      name: "spacing",
      type: "number | string",
      defaultValue: "12",
      description: "Pattern spacing.",
    },
    {
      name: "dotSize",
      type: "number | string",
      defaultValue: "4",
      description: "Primary dot radius.",
    },
    {
      name: "density",
      type: '"uniform" | "fade"',
      defaultValue: '"fade"',
      description: "Uniform or directional printed density.",
    },
  ],
};
