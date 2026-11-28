import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { configureSwirskiNativeFonts, nativeFontFamilies } from "./fonts";
import { NativeSwirskiProvider, swirskiNativeThemePresets, useNativeSwirskiTheme } from "./theme";

vi.mock("react-native", () => ({
  Platform: { select: (options: { default: string }) => options.default },
}));

it("inherits native scheme, preset palette, spacing and motion across partial providers", () => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeSwirskiProvider colorScheme="dark" theme={swirskiNativeThemePresets.minimal}>
      <NativeSwirskiProvider theme={{
        semantic: { primary: "#123456" },
        primitive: { radius: { md: 10 }, motion: { reduce: true } },
      }}>{children}</NativeSwirskiProvider>
    </NativeSwirskiProvider>
  );
  const { result } = renderHook(useNativeSwirskiTheme, { wrapper });
  expect(result.current.scheme).toBe("dark");
  expect(result.current.colors.surface).toBe("#202633");
  expect(result.current.colors.blue).toBe("#123456");
  expect(result.current.radii).toEqual({ sm: 6, md: 10, lg: 12 });
  expect(result.current.spacing.md).toBe(21);
  expect(result.current.reduceMotion).toBe(true);
});

it("keeps standalone native components on the Classic palette", () => {
  const { result } = renderHook(useNativeSwirskiTheme);
  expect(result.current.colors.blue).toBe("#0057ff");
  expect(result.current.borderWidth).toBe(4);
  expect(result.current.shadowScale).toBe(1);
});

it("shares one resolved native theme per provider across rerenders", () => {
  function Wrapper({ children }: { children: ReactNode }) {
    return <NativeSwirskiProvider theme={swirskiNativeThemePresets.industrial}>{children}</NativeSwirskiProvider>;
  }

  const { result, rerender } = renderHook(() => [useNativeSwirskiTheme(), useNativeSwirskiTheme()], { wrapper: Wrapper });
  const first = result.current[0];
  expect(result.current[1]).toBe(first);
  rerender();
  expect(result.current[0]).toBe(first);
});

it("uses live font configuration in both memoized provider and standalone themes", () => {
  const configured = renderHook(useNativeSwirskiTheme, { wrapper: NativeSwirskiProvider });
  const standalone = renderHook(useNativeSwirskiTheme);
  const previous = nativeFontFamilies.display;
  try {
    act(() => configureSwirskiNativeFonts({ display: "Fixture Display" }));
    expect(configured.result.current.fonts.display).toBe("Fixture Display");
    expect(standalone.result.current.fonts.display).toBe("Fixture Display");
  } finally {
    act(() => configureSwirskiNativeFonts({ display: previous }));
  }
});
