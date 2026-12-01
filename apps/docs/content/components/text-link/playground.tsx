"use client";

import { TextLink } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const textLinkPlayground: PlaygroundDefinition = {
  controls: [{ name: "underline", label: "underline", type: "select", options: ["always","hover","none"], defaultValue: "always" }],
  render: ({ underline }) => (<TextLink href="#details" underline={underline as "always" | "hover" | "none"}>Read the details</TextLink>),
  getCode: ({ underline }) => "<TextLink href=\"#details\" underline=\"always\">Read the details</TextLink>".replace("always", String(underline)),
};
