"use client";
import { Marquee, type MarqueeDirection, type MarqueeTone } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import {
  booleanValue,
  jsxString,
  jsxText,
  numberValue,
  textValue,
} from "../playground-utils";
export const marqueePlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "children",
      label: "children",
      type: "text",
      defaultValue: "REACT ✳ TYPESCRIPT ✳ OPEN SOURCE ✳ SERVER RENDERED ✳",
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
      tone={textValue(v, "tone") as MarqueeTone}
      direction={textValue(v, "direction") as MarqueeDirection}
      speed={numberValue(v, "speed")}
      animated={booleanValue(v, "animated")}
    >
      {textValue(v, "children")}
    </Marquee>
  ),
  getCode: (v) =>
    `<Marquee tone=${jsxString(textValue(v, "tone"))} direction=${jsxString(textValue(v, "direction"))} speed={${numberValue(v, "speed")}} animated={${booleanValue(v, "animated")}}>${jsxText(textValue(v, "children"))}</Marquee>`,
};
