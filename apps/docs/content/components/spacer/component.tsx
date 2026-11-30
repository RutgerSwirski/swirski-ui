import type { ComponentDoc } from "../../types";

export const spacerComponentDoc: ComponentDoc = {
  slug: "spacer",
  title: "Spacer",
  category: "Layout",
  description: "Presentational fixed or flexible space on a flex axis.",
  importCode: "import { Spacer, Flex } from \"@swirski/ui\";",
  usageCode: "<div style={{ display: \"flex\" }}><span>Leading</span><Spacer  /><span>Trailing</span></div>",
  compositionCode: "<Flex><span>Leading</span><Spacer /><span>Trailing</span></Flex>",
};
