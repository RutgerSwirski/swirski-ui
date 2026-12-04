"use client";
import { Sticker } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import {
  booleanValue,
  jsxString,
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
      shape={textValue(v, "shape") as never}
      tone={textValue(v, "tone") as never}
      variant={textValue(v, "variant") as never}
      rotation={numberValue(v, "rotation")}
      withShadow={booleanValue(v, "withShadow")}
    >
      {textValue(v, "children")}
    </Sticker>
  ),
  getCode: (v) =>
    `<Sticker shape=${jsxString(textValue(v, "shape"))} tone=${jsxString(textValue(v, "tone"))} rotation={${numberValue(v, "rotation")}}>${textValue(v, "children")}</Sticker>`,
};
