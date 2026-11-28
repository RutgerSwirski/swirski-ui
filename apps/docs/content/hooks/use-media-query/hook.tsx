import { Badge } from "@swirski/ui";
import type { HookDoc } from "../../types";

export const useMediaQueryHookDoc: HookDoc = {
  slug: "use-media-query",
  title: "useMediaQuery",
  description: "Tracks a CSS media query and shares the browser listener with identical queries.",
  category: "Hooks",
  importCode: `import { useMediaQuery } from "@swirski/ui";`,
  usageCode: `const isDesktop = useMediaQuery("(min-width: 1024px)");`,
  preview: <Badge tone="blue">Responsive state hook</Badge>,
  props: [
    {
      name: "query",
      type: "string",
      required: true,
      description: "CSS media query to observe.",
    },
    {
      name: "initialValue",
      type: "boolean",
      defaultValue: "false",
      description: "Fallback during SSR, hydration and when matchMedia is unavailable.",
    },
  ],
  returns: [
    {
      name: "matches",
      type: "boolean",
      description: "Whether the media query currently matches.",
    },
  ],
};
