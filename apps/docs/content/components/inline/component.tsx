import type { ComponentDoc } from "../../types";

export const inlineComponentDoc: ComponentDoc = {
  slug: "inline",
  title: "Inline",
  category: "Layout",
  description: "Horizontal layout for wrapping groups.",
  importCode: "import { Inline } from \"@swirski/ui\";",
  usageCode: "<Inline gap=\"xs\" wrap><span>Draft</span><span>Preview</span></Inline>",
  compositionCode: "<Inline as=\"nav\" gap={{ base: \"xs\", sm: \"md\" }} reverse><span>Draft</span><span>Preview</span></Inline>\n\n// Responsive values inherit from base, then sm (640px), then lg (1024px).",
};
