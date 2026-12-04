"use client";

import { Checkerboard } from "@swirski/ui";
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
  return previewSurfaces[textValue(values, "surface")] ?? previewSurfaces.surface;
}

export const checkerboardPlayground: PlaygroundDefinition = {
  controls: [
    { name: "colorMode", label: "Pattern colour mode", type: "select", defaultValue: "theme", options: ["theme", "custom"] },
    { name: "color", label: "Custom pattern colour", type: "color", defaultValue: "#0057FF" },
    { name: "surface", label: "Preview surface (not a prop)", type: "select", defaultValue: "surface", options: ["surface", "paper", "ink", "yellow", "custom"] },
    { name: "backgroundColor", label: "Custom preview background", type: "color", defaultValue: "#F5F5F3" },
    { name: "size", label: "Tile size", type: "number", defaultValue: 24, min: 8, max: 80, step: 2 },
    { name: "opacity", label: "Opacity", type: "number", defaultValue: 0.18, min: 0.05, max: 1, step: 0.05 },
  ],
  render: (values) => {
    const custom = textValue(values, "colorMode") === "custom";
    return (
      <div className="relative h-64 overflow-hidden" style={previewStyle(values)}>
        <Checkerboard
          className="inset-0"
          color={custom ? textValue(values, "color") : undefined}
          size={numberValue(values, "size")}
          opacity={numberValue(values, "opacity")}
        />
      </div>
    );
  },
  getCode: (values) => {
    const color = textValue(values, "colorMode") === "custom"
      ? ` color=${jsxString(textValue(values, "color"))}`
      : "";
    return `<Checkerboard${color} size={${numberValue(values, "size")}} opacity={${numberValue(values, "opacity")}} />`;
  },
};
