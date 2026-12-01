"use client";

import { Figure, FigureCaption } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const figurePlayground: PlaygroundDefinition = {
  controls: [{ name: "caption", label: "caption", type: "select", options: ["Workshop material study","Detail of the original fabric"], defaultValue: "Workshop material study" }],
  render: ({ caption }) => (<Figure><div className="aspect-video bg-[var(--sw-color-paper)]" /><FigureCaption>{String(caption)}</FigureCaption></Figure>),
  getCode: ({ caption }) => "<Figure><div className=\"aspect-video bg-[var(--sw-color-paper)]\" /><FigureCaption>Workshop material study</FigureCaption></Figure>".replace("Workshop material study", String(caption)),
};
