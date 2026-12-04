import { expect, it } from "vitest";
import { resolveSwirskiTheme, swirskiThemePresets } from "./theme-tokens";

function luminance(hex: string) {
  const channels = [1, 3, 5].map(
    (start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255,
  );
  const [red, green, blue] = channels.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

for (const preset of ["pop", "print"] as const) {
  for (const scheme of ["light", "dark"] as const) {
    it(`keeps ${preset} ${scheme} semantic pairs readable`, () => {
      const { variables } = resolveSwirskiTheme(scheme, [
        swirskiThemePresets[preset],
      ]);
      const contrast = (
        foreground: string,
        background: string,
        minimum = 4.5,
      ) => {
        const values = [foreground, background].map((key) =>
          luminance(variables[`--sw-color-${key}`]),
        );
        const ratio =
          (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
        expect(
          ratio,
          `${foreground} against ${background}`,
        ).toBeGreaterThanOrEqual(minimum);
      };
      for (const background of ["paper", "surface"]) {
        for (const foreground of [
          "ink",
          "muted",
          "blue-text",
          "yellow-text",
          "red-text",
        ])
          contrast(foreground, background);
        contrast("focus", background, 3);
      }
      for (const color of [
        "blue",
        "yellow",
        "red",
        "accent",
        "success",
        "warning",
        "information",
        "disabled",
      ]) {
        contrast(`on-${color}`, color);
      }
    });
  }
}
