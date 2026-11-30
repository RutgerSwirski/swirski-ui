import type { ComponentDoc } from "../../types";

export const stackComponentDoc: ComponentDoc = {
  slug: "stack",
  title: "Stack",
  category: "Layout",
  description: "Vertical layout with theme-aware gaps.",
  importCode: "import { Stack } from \"@swirski/ui\";",
  usageCode: "<Stack gap=\"sm\" align=\"stretch\"><strong>Account</strong><span>Manage your profile</span></Stack>",
  compositionCode: "<Stack as=\"section\" gap={{ base: \"sm\", lg: \"lg\" }}><strong>Account</strong><span>Manage your profile</span></Stack>\n\n// Responsive values inherit from base, then sm (640px), then lg (1024px).",
};
