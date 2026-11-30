import type { ComponentDoc } from "../../types";

export const iconButtonComponentDoc: ComponentDoc = {
  slug: "icon-button",
  title: "IconButton",
  category: "Forms & Controls",
  description: "Icon-only action using Button interaction and theme styles.",
  importCode: "import { IconButton } from \"@swirski/ui\";",
  usageCode: "<IconButton aria-label=\"Open project\" size=\"sm\">↗</IconButton>",
  compositionCode: "<IconButton aria-label=\"Open project\" asChild><a href=\"/projects\"><span aria-hidden=\"true\">↗</span></a></IconButton>",
};
