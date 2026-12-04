"use client";

import { Halftone, type HalftoneProps } from "@swirski/ui";
import type { CSSProperties } from "react";
import type { PlaygroundDefinition, PlaygroundValues } from "../../types";
import { jsxString, numberValue, textValue } from "../playground-utils";

const previewSurfaces: Record<string, { background: string; color: string }> = {
  surface: { background: "var(--sw-color-surface)", color: "var(--sw-color-ink)" },
  paper: { background: "var(--sw-color-paper)", color: "var(--sw-color-ink)" },
  ink: { background: "var(--sw-color-ink)", color: "var(--sw-color-paper)" },
  yellow: { background: "var(--sw-color-yellow)", color: "var(--sw-color-on-yellow)" },
};

function previewStyle(values: PlaygroundValues): CSSProperties {
  if (textValue(values, "surface") === "custom") {
    return { background: textValue(values, "backgroundColor"), color: "var(--sw-color-ink)" };
  }
  return previewSurfaces[textValue(values, "surface")] ?? previewSurfaces.yellow;
}

export const halftonePlayground: PlaygroundDefinition = {
  controls: [
    { name: "colorMode", label: "Pattern colour mode", type: "select", defaultValue: "theme", options: ["theme", "custom"] },
    { name: "color", label: "Custom pattern colour", type: "color", defaultValue: "#0B0B0C" },
    { name: "surface", label: "Preview surface (not a prop)", type: "select", defaultValue: "yellow", options: ["surface", "paper", "ink", "yellow", "custom"] },
    { name: "backgroundColor", label: "Custom preview background", type: "color", defaultValue: "#FFD400" },
    { name: "spacing", label: "Spacing", type: "number", defaultValue: 12, min: 6, max: 32, step: 1 },
    { name: "dotSize", label: "Dot size", type: "number", defaultValue: 4, min: 1, max: 10, step: 1 },
    { name: "density", label: "Density", type: "select", defaultValue: "fade", options: ["fade", "uniform"] },
    { name: "angle", label: "Fade angle", type: "number", defaultValue: 20, min: -180, max: 180, step: 5 },
    { name: "opacity", label: "Opacity", type: "number", defaultValue: 0.3, min: 0.05, max: 1, step: 0.05 },
  ],
  render: (values) => {
    const custom = textValue(values, "colorMode") === "custom";
    return (
      <div className="relative h-64 overflow-hidden" style={previewStyle(values)}>
        <Halftone
          className="inset-0"
          color={custom ? textValue(values, "color") : undefined}
          spacing={numberValue(values, "spacing")}
          dotSize={numberValue(values, "dotSize")}
          opacity={numberValue(values, "opacity")}
          density={textValue(values, "density") as HalftoneProps["density"]}
          angle={numberValue(values, "angle")}
        />
      </div>
    );
  },
  getCode: (values) => {
    const color = textValue(values, "colorMode") === "custom"
      ? ` color=${jsxString(textValue(values, "color"))}`
      : "";
    return `<Halftone${color} spacing={${numberValue(values, "spacing")}} dotSize={${numberValue(values, "dotSize")}} density=${jsxString(textValue(values, "density"))} angle={${numberValue(values, "angle")}} opacity={${numberValue(values, "opacity")}} />`;
  },
};
