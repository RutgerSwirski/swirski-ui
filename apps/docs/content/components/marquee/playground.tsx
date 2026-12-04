"use client";
import { Marquee } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import {
  booleanValue,
  jsxString,
  numberValue,
  textValue,
} from "../playground-utils";
export const marqueePlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "children",
      label: "children",
      type: "text",
      defaultValue: "RECLAIMED MATERIALS ✳ MADE BY HAND ✳ ONE OF ONE ✳",
    },
    {
      name: "tone",
      label: "tone",
      type: "select",
      defaultValue: "yellow",
      options: ["yellow", "blue", "red", "paper", "ink"],
    },
    {
      name: "direction",
      label: "direction",
      type: "select",
      defaultValue: "left",
      options: ["left", "right"],
    },
    {
      name: "speed",
      label: "speed",
      type: "number",
      defaultValue: 40,
      min: 10,
      max: 120,
      step: 5,
    },
    {
      name: "animated",
      label: "animated",
      type: "boolean",
      defaultValue: true,
    },
  ],
  render: (v) => (
    <Marquee
      tone={textValue(v, "tone") as never}
      direction={textValue(v, "direction") as never}
      speed={numberValue(v, "speed")}
      animated={booleanValue(v, "animated")}
    >
      {textValue(v, "children")}
    </Marquee>
  ),
  getCode: (v) =>
    `<Marquee tone=${jsxString(textValue(v, "tone"))} speed={${numberValue(v, "speed")}}>${textValue(v, "children")}</Marquee>`,
};
