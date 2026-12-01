import { TextLink } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const textLinkComponentDoc: ComponentDoc = {
  slug: "text-link",
  title: "Text Link",
  category: "Navigation",
  description: "Use descriptive text. For framework routing, pass renderLink in the same server module and forward its anchor props.",
  importCode: 'import { TextLink } from "@swirski/ui";',
  usageCode: "<TextLink href=\"#details\" underline=\"always\">Read the details</TextLink>",
  preview: <TextLink href="#details" underline="always">Read the details</TextLink>,
};
