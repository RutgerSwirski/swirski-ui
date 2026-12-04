"use client";
import { HighlightText, Text } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import { textValue } from "../playground-utils";
export const highlightTextPlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "children",
      label: "children",
      type: "text",
      defaultValue: "creative people",
    },
    {
      name: "tone",
      label: "tone",
      type: "select",
      defaultValue: "yellow",
      options: ["yellow", "blue", "red", "ink"],
    },
    {
      name: "variant",
      label: "variant",
      type: "select",
      defaultValue: "marker",
      options: ["marker", "block", "underline"],
    },
  ],
  render: (v) => (
    <Text size="xl">
      Designed for{" "}
      <HighlightText
        tone={textValue(v, "tone") as never}
        variant={textValue(v, "variant") as never}
      >
        {textValue(v, "children")}
      </HighlightText>
      .
    </Text>
  ),
  getCode: (v) =>
    `<HighlightText tone="${textValue(v, "tone")}" variant="${textValue(v, "variant")}">${textValue(v, "children")}</HighlightText>`,
};
