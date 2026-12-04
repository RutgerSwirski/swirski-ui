"use client";
import { Checkerboard } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import { numberValue } from "../playground-utils";
export const checkerboardPlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "size",
      label: "size",
      type: "number",
      defaultValue: 24,
      min: 8,
      max: 80,
      step: 2,
    },
    {
      name: "opacity",
      label: "opacity",
      type: "number",
      defaultValue: 0.15,
      min: 0.05,
      max: 1,
      step: 0.05,
    },
  ],
  render: (v) => (
    <div className="relative h-64 overflow-hidden bg-[#F5F5F3]">
      <Checkerboard
        className="inset-0"
        size={numberValue(v, "size")}
        opacity={numberValue(v, "opacity")}
      />
    </div>
  ),
  getCode: (v) =>
    `<Checkerboard size={${numberValue(v, "size")}} opacity={${numberValue(v, "opacity")}} />`,
};
