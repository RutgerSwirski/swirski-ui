"use client";
import { Shape, type ShapeTone, type ShapeType } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import { booleanValue, numberValue, textValue } from "../playground-utils";
export const shapePlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "type",
      label: "type",
      type: "select",
      defaultValue: "star",
      options: [
        "star",
        "asterisk",
        "circle",
        "diamond",
        "cross",
        "arrow",
        "lightning",
        "sparkle",
      ],
    },
    {
      name: "tone",
      label: "tone",
      type: "select",
      defaultValue: "yellow",
      options: ["yellow", "blue", "red", "ink", "paper"],
    },
    {
      name: "size",
      label: "size",
      type: "number",
      defaultValue: 100,
      min: 32,
      max: 240,
      step: 4,
    },
    {
      name: "rotation",
      label: "rotation",
      type: "number",
      defaultValue: 0,
      min: -45,
      max: 45,
      step: 1,
    },
    {
      name: "withShadow",
      label: "shadow",
      type: "boolean",
      defaultValue: true,
    },
  ],
  render: (v) => (
    <Shape
      type={textValue(v, "type") as ShapeType}
      tone={textValue(v, "tone") as ShapeTone}
      size={numberValue(v, "size")}
      rotation={numberValue(v, "rotation")}
      withShadow={booleanValue(v, "withShadow")}
    />
  ),
  getCode: (v) =>
    `<Shape type="${textValue(v, "type")}" size={${numberValue(v, "size")}} tone="${textValue(v, "tone")}" rotation={${numberValue(v, "rotation")}} withShadow={${booleanValue(v, "withShadow")}} />`,
};
