import { Figure, FigureCaption } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const figureComponentDoc: ComponentDoc = {
  slug: "figure",
  title: "Figure",
  category: "Layout",
  description: "Put FigureCaption first or last. Compose AspectRatio or ImageFrame around photos or video and give meaningful images alt text.",
  importCode: 'import { Figure, FigureCaption } from "@swirski/ui";',
  usageCode: "<Figure><div className=\"aspect-video bg-[var(--sw-color-paper)]\" /><FigureCaption>Workshop material study</FigureCaption></Figure>",
  preview: <Figure><div className="aspect-video bg-[var(--sw-color-paper)]" /><FigureCaption>Workshop material study</FigureCaption></Figure>,
};
