"use client";

import { Separator } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";
import {
  jsxString,
  textValue,
} from "../playground-utils";

export const separatorPlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "variant",
      label: "variant",
      type: "select",
      defaultValue: "solid",
      options: ["solid", "dashed", "double", "zigzag", "hazard", "stitch"],
    },
    {
      name: "orientation",
      label: "orientation",
      type: "select",
      defaultValue: "horizontal",
      options: ["horizontal", "vertical"],
    },
    {
      name: "tone",
      label: "tone",
      type: "select",
      defaultValue: "black",
      options: ["black", "muted", "white", "blue", "yellow", "red"],
    },
  ],
  render: (values) => {
    return (
      <div
        className={
          textValue(values, "orientation") === "vertical" ? "h-40" : "w-full"
        }
      >
        <Separator
          orientation={
            textValue(values, "orientation") as "horizontal" | "vertical"
          }
          tone={textValue(values, "tone") as never}
          variant={textValue(values, "variant") as never}
        />
      </div>
    );
  },
  getCode: (values) => `<Separator
  orientation=${jsxString(textValue(values, "orientation"))}
  tone=${jsxString(textValue(values, "tone"))}
  variant=${jsxString(textValue(values, "variant"))}
/>`,
};
