"use client";
import { Sticker, type StickerShape, type StickerTone, type StickerVariant } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import {
  booleanValue,
  jsxString,
  jsxText,
  numberValue,
  textValue,
} from "../playground-utils";
export const stickerPlayground: PlaygroundDefinition = {
  controls: [
    { name: "children", label: "children", type: "text", defaultValue: "NEW!" },
    {
      name: "shape",
      label: "shape",
      type: "select",
      defaultValue: "starburst",
      options: ["rectangle", "circle", "starburst", "scalloped", "polygon"],
    },
    {
      name: "tone",
      label: "tone",
      type: "select",
      defaultValue: "yellow",
      options: ["yellow", "blue", "red", "white", "black"],
    },
    {
      name: "variant",
      label: "variant",
      type: "select",
      defaultValue: "solid",
      options: ["solid", "outline", "stamp"],
    },
    {
      name: "rotation",
      label: "rotation",
      type: "number",
      defaultValue: -8,
      min: -30,
      max: 30,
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
    <Sticker
      shape={textValue(v, "shape") as StickerShape}
      tone={textValue(v, "tone") as StickerTone}
      variant={textValue(v, "variant") as StickerVariant}
      rotation={numberValue(v, "rotation")}
      withShadow={booleanValue(v, "withShadow")}
    >
      {textValue(v, "children")}
    </Sticker>
  ),
  getCode: (v) =>
    `<Sticker shape=${jsxString(textValue(v, "shape"))} tone=${jsxString(textValue(v, "tone"))} variant=${jsxString(textValue(v, "variant"))} rotation={${numberValue(v, "rotation")}} withShadow={${booleanValue(v, "withShadow")}}>${jsxText(textValue(v, "children"))}</Sticker>`,
};
