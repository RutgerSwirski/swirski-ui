import type { ComponentDoc } from "../../types";

export const aspectRatioComponentDoc: ComponentDoc = {
  slug: "aspect-ratio",
  title: "AspectRatio",
  category: "Media",
  description: "Responsive frame with a native CSS aspect ratio.",
  importCode: "import { AspectRatio } from \"@swirski/ui\";",
  usageCode: "<AspectRatio ratio=\"16 / 9\" ><span>Project preview</span></AspectRatio>",
  compositionCode: "<AspectRatio ratio=\"16 / 9\"><img src=\"/project.jpg\" alt=\"Project preview\" /></AspectRatio>",
};
