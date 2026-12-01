import { Section } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const sectionComponentDoc: ComponentDoc = {
  slug: "section",
  title: "Section",
  category: "Layout",
  description: "Name significant sections with aria-labelledby. Compose Container or Stack for gutters and spacing between children.",
  importCode: 'import { Section } from "@swirski/ui";',
  usageCode: "<Section aria-labelledby=\"sample-heading\" width=\"reading\"><h2 id=\"sample-heading\">Workshop notes</h2><p>Made in small batches.</p></Section>",
  preview: <Section aria-labelledby="sample-heading" width="reading"><h2 id="sample-heading">Workshop notes</h2><p>Made in small batches.</p></Section>,
};
