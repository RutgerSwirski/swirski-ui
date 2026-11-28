"use client";

import { type CSSProperties, type HTMLAttributes, type ReactNode, createContext, useContext, useMemo, useState } from "react";
import clsx from "clsx";
import { PortalRootContext } from "../hooks/use-portal-root/usePortalRoot";
import { resolveSwirskiTheme, swirskiDefaultTheme, type SwirskiColorScheme, type SwirskiTheme } from "./theme-tokens";

export type SwirskiProviderProps = {
  children: ReactNode;
  colorScheme?: SwirskiColorScheme;
  theme?: SwirskiTheme;
} & HTMLAttributes<HTMLDivElement>;

const SwirskiThemeContext = /* @__PURE__ */ createContext(swirskiDefaultTheme);
const ThemeLineage = /* @__PURE__ */ createContext<{ scheme: SwirskiColorScheme; themes: readonly SwirskiTheme[] } | null>(null);

export function SwirskiProvider({ children, className, colorScheme, style, theme, ...props }: SwirskiProviderProps) {
  const parent = useContext(ThemeLineage);
  const scheme = colorScheme ?? parent?.scheme ?? "light";
  const lineage = useMemo(() => {
    const cssVariables: NonNullable<SwirskiTheme["cssVariables"]> = {};
    for (const [name, value] of Object.entries(style ?? {})) {
      if (name.startsWith("--") && typeof value === "string") {
        cssVariables[name] = value;
      }
    }
    return { scheme, themes: [...(parent?.themes ?? []), ...(theme ? [theme] : []), { cssVariables }] };
  }, [scheme, parent, theme, style]);
  const resolved = useMemo(() => resolveSwirskiTheme(scheme, lineage.themes), [scheme, lineage]);
  const [portalRoot, setPortalRoot] = useState<HTMLDivElement | null>(null);

  return (
    <ThemeLineage.Provider value={lineage}>
      <SwirskiThemeContext.Provider value={resolved.tokens}>
        <div
          className={clsx("swirski-provider min-h-full", className)}
          data-swirski-color-scheme={scheme}
          data-swirski-reduce-motion={resolved.reduced ? "" : undefined}
          style={{ ...resolved.variables, ...style } as CSSProperties}
          {...props}
        >
          <PortalRootContext.Provider value={portalRoot}>
            {children}
            <div ref={setPortalRoot} style={{ display: "contents" }} />
          </PortalRootContext.Provider>
        </div>
      </SwirskiThemeContext.Provider>
    </ThemeLineage.Provider>
  );
}

export function useSwirskiTheme() {
  return useContext(SwirskiThemeContext);
}
