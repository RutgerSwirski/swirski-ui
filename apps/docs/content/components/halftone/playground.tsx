"use client";
import { Halftone } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import { numberValue, textValue } from "../playground-utils";
export const halftonePlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "spacing",
      label: "spacing",
      type: "number",
      defaultValue: 12,
      min: 6,
      max: 32,
      step: 1,
    },
    {
      name: "dotSize",
      label: "dot size",
      type: "number",
      defaultValue: 4,
      min: 1,
      max: 10,
      step: 1,
    },
    {
      name: "opacity",
      label: "opacity",
      type: "number",
      defaultValue: 0.3,
      min: 0.05,
      max: 1,
      step: 0.05,
    },
    {
      name: "density",
      label: "density",
      type: "select",
      defaultValue: "fade",
      options: ["fade", "uniform"],
    },
  ],
  render: (v) => (
    <div className="relative h-64 overflow-hidden bg-[#FFD400]">
      <Halftone
        className="inset-0"
        spacing={numberValue(v, "spacing")}
        dotSize={numberValue(v, "dotSize")}
        opacity={numberValue(v, "opacity")}
        density={textValue(v, "density") as never}
      />
    </div>
  ),
  getCode: (v) =>
    `<Halftone spacing={${numberValue(v, "spacing")}} dotSize={${numberValue(v, "dotSize")}} opacity={${numberValue(v, "opacity")}} />`,
};
