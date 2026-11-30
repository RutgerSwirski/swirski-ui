import type { ComponentDoc } from "../../types";

export const flexComponentDoc: ComponentDoc = {
  slug: "flex",
  title: "Flex",
  category: "Layout",
  description: "Responsive flex direction, alignment, wrapping and spacing.",
  importCode: "import { Flex } from \"@swirski/ui\";",
  usageCode: "<Flex direction=\"row\" gap=\"md\"><span>Projects</span><span>Filters</span></Flex>",
  compositionCode: "<Flex direction={{ base: \"column\", sm: \"row\" }} gap=\"md\" columnGap=\"2rem\" justify=\"space-between\"><span>Projects</span><span>Filters</span></Flex>\n\n// Responsive values inherit from base, then sm (640px), then lg (1024px).",
};
