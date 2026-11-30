import type { ComponentDoc } from "../../types";

export const boxComponentDoc: ComponentDoc = {
  slug: "box",
  title: "Box",
  category: "Layout",
  description: "Polymorphic container for common CSS sizing and spacing.",
  importCode: "import { Box } from \"@swirski/ui\";",
  usageCode: "<Box padding=\"sm\" background=\"var(--sw-color-surface)\" border=\"1px solid var(--sw-color-border)\">Project notes</Box>",
  compositionCode: "<Box as=\"article\" padding=\"md\" maxWidth=\"36rem\" background=\"var(--sw-color-surface)\" border=\"1px solid var(--sw-color-border)\">Project notes</Box>",
};
