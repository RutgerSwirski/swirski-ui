import { HighlightText, Text } from "@swirski/ui";
import type { ComponentDoc } from "../../types";
export const highlightTextComponentDoc: ComponentDoc = {
  slug: "highlight-text",
  title: "HighlightText",
  description:
    "An inline marker, colour block or thick underline that composes with Text and headings.",
  category: "Typography",
  importCode: `import { HighlightText } from "@swirski/ui";`,
  usageCode: `<Text>Designed for <HighlightText tone="yellow">creative people.</HighlightText></Text>`,
  preview: (
    <Text size="xl">
      Designed for <HighlightText>creative people.</HighlightText>
    </Text>
  ),
  props: [
    {
      name: "tone",
      type: '"blue" | "yellow" | "red" | "ink"',
      defaultValue: '"yellow"',
      description: "Semantic Swirski colour.",
    },
    {
      name: "variant",
      type: '"marker" | "block" | "underline"',
      defaultValue: '"marker"',
      description: "Inline graphic treatment.",
    },
  ],
};
