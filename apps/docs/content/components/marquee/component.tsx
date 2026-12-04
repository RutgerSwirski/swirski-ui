import { Marquee } from "@swirski/ui";
import type { ComponentDoc } from "../../types";
export const marqueeComponentDoc: ComponentDoc = {
  slug: "marquee",
  title: "Marquee",
  description:
    "A lightweight announcement strip with CSS movement, a keyboard-operable pause control and a readable reduced-motion fallback.",
  category: "Visual Effects",
  importCode: `import { Marquee } from "@swirski/ui";`,
  usageCode: `<Marquee tone="yellow" speed={40}>REACT ✳ TYPESCRIPT ✳ OPEN SOURCE ✳</Marquee>`,
  preview: <Marquee>React ✳ TypeScript ✳ Open source ✳</Marquee>,
  props: [
    {
      name: "animated",
      type: "boolean",
      defaultValue: "true",
      description: "Disables movement for a static server-rendered strip.",
    },
    {
      name: "direction",
      type: '"left" | "right"',
      defaultValue: '"left"',
      description: "Movement direction.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "40",
      description: "Relative animation speed. Zero renders a static strip.",
    },
  ],
};
