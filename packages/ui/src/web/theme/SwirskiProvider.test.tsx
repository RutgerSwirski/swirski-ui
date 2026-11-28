import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SwirskiProvider, useSwirskiTheme } from "./SwirskiProvider";
import { createSwirskiTheme, resolveSwirskiTheme, swirskiThemePresets } from "./theme-tokens";

describe("semantic themes", () => {
  it("merges primitive, semantic, legacy and CSS overrides in order", () => {
    const parent = createSwirskiTheme({
      primitive: { palette: { blue: "#111111" }, radius: { sm: "2px" } },
      semantic: { primary: "#222222", focus: "#1a1a1a" },
      colorBlue: "#333333",
      dark: { colorBlue: "#444444" },
    });
    const child = createSwirskiTheme({
      primitive: { radius: { md: "8px" }, motion: { reduce: true } },
      cssVariables: { "--sw-color-blue": "#555555" },
    });
    const dark = resolveSwirskiTheme("dark", [parent, child]);
    expect(dark.tokens.colorBlue).toBe("#555555");
    expect(dark.variables["--sw-radius-sm"]).toBe("2px");
    expect(dark.variables["--sw-radius-md"]).toBe("8px");
    expect(dark.reduced).toBe(true);
    expect(resolveSwirskiTheme("light", [parent]).tokens.colorBlue).toBe("#333333");
    expect(resolveSwirskiTheme("dark", [parent]).tokens.colorBlue).toBe("#444444");
  });

  it("inherits the scheme and changes token values without remounting children", () => {
    function Probe() {
      const { colorInk, colorBlue } = useSwirskiTheme();
      return <output>{colorInk} {colorBlue}</output>;
    }
    const view = (colorScheme: "light" | "dark") => (
      <SwirskiProvider colorScheme={colorScheme} theme={swirskiThemePresets.minimal}>
        <SwirskiProvider theme={{ semantic: { primary: "#123456" } }}><Probe /></SwirskiProvider>
      </SwirskiProvider>
    );
    const { rerender } = render(view("light"));
    const node = screen.getByRole("status");
    expect(node).toHaveTextContent("#20252e #123456");
    rerender(view("dark"));
    expect(screen.getByRole("status")).toBe(node);
    expect(node).toHaveTextContent("#f1f4fa #123456");
  });
});
