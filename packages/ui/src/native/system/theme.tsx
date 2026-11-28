import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { swirskiColors, swirskiRadii, swirskiSpacing } from "../../shared/tokens";
import { nativeFontRevision, subscribeToNativeFonts } from "./font-changes";
import { nativeFontFamilies, type NativeFontFamilies } from "./fonts";

type NativeScheme = "light" | "dark";
const baseColors = {
  ...swirskiColors,
  onBlue: "#ffffff", onYellow: "#0b0b0c", onRed: "#0b0b0c",
  blueText: "#0046d1", yellowText: "#735800", redText: "#a91c1c",
  muted: "rgba(11, 11, 12, 0.68)", subtle: "rgba(11, 11, 12, 0.67)",
};

const darkColors: Partial<Record<keyof typeof baseColors, string>> = {
  paper: "#121212", surface: "#1d1d1f", ink: "#f7f7f2", shadow: "#ffd400", focus: "#ffd400",
  muted: "rgba(247, 247, 242, 0.68)", subtle: "rgba(247, 247, 242, 0.67)",
  blueText: "#82aaff", yellowText: "#ffd400", redText: "#ff7777",
};

export type NativeThemeColors = Record<keyof typeof baseColors, string>;

const semanticAliases = {
  primary: "blue", onPrimary: "onBlue", primaryText: "blueText",
  secondary: "yellow", onSecondary: "onYellow", secondaryText: "yellowText",
  danger: "red", onDanger: "onRed", dangerText: "redText",
  background: "paper", surface: "surface", foreground: "ink", muted: "muted", focus: "focus",
} as const;

export type NativeThemeLayer = {
  semantic?: Partial<Record<keyof typeof semanticAliases, string>>;
  primitive?: {
    palette?: Partial<NativeThemeColors>;
    spacing?: Partial<Record<keyof typeof swirskiSpacing, number>>;
    radius?: Partial<Record<keyof typeof swirskiRadii, number>>;
    typography?: Partial<NativeFontFamilies> & { scale?: number };
    borderWidth?: number;
    shadowScale?: number;
    motion?: { reduce?: boolean; stiffnessScale?: number };
  };
};

export type NativeSwirskiTheme = NativeThemeLayer & {
  light?: NativeThemeLayer;
  dark?: NativeThemeLayer;
};

const NativeThemeContext = /* @__PURE__ */ createContext<{
  scheme: NativeScheme;
  layers: readonly NativeSwirskiTheme[];
  resolved: ReturnType<typeof resolveTheme>;
} | null>(null);

const emptySubscription = () => () => {};

export function NativeSwirskiProvider({ children, colorScheme, theme }: {
  children: ReactNode;
  colorScheme?: NativeScheme;
  theme?: NativeSwirskiTheme;
}) {
  const parent = useContext(NativeThemeContext);
  const scheme = colorScheme ?? parent?.scheme ?? "light";
  const parentLayers = parent?.layers;
  const layers = useMemo(() => theme ? [...(parentLayers ?? []), theme] : (parentLayers ?? []), [parentLayers, theme]);
  const fontRevision = useSyncExternalStore(subscribeToNativeFonts, nativeFontRevision, nativeFontRevision);
  const resolved = useMemo(() => resolveTheme(scheme, layers), [scheme, layers, fontRevision]);
  const context = useMemo(() => ({ scheme, layers, resolved }), [scheme, layers, resolved]);
  return <NativeThemeContext.Provider value={context}>{children}</NativeThemeContext.Provider>;
}

let standalone: { revision: number; theme: ReturnType<typeof resolveTheme> } | undefined;

export function useNativeSwirskiTheme() {
  const context = useContext(NativeThemeContext);
  const revision = useSyncExternalStore(context ? emptySubscription : subscribeToNativeFonts, nativeFontRevision, nativeFontRevision);
  if (context) return context.resolved;
  if (standalone?.revision !== revision) standalone = { revision, theme: resolveTheme("light", []) };
  return standalone.theme;
}

function resolveTheme(scheme: NativeScheme, layers: readonly NativeSwirskiTheme[]) {
  const colors: NativeThemeColors = { ...baseColors, ...(scheme === "dark" ? darkColors : undefined) };
  const spacing: Record<keyof typeof swirskiSpacing, number> = { ...swirskiSpacing };
  const radii: Record<keyof typeof swirskiRadii, number> = { ...swirskiRadii };
  const fonts = { ...nativeFontFamilies };
  let borderWidth = 4;
  let shadowScale = 1;
  let typeScale = 1;
  let reduceMotion = false;
  let stiffnessScale = 1;
  for (const theme of layers) {
    for (const layer of [theme, theme[scheme]]) {
      const primitive = layer?.primitive;
      if (primitive) {
        Object.assign(colors, primitive.palette);
        Object.assign(spacing, primitive.spacing);
        Object.assign(radii, primitive.radius);
        if (primitive.typography) {
          const { scale, ...families } = primitive.typography;
          Object.assign(fonts, families);
          typeScale = scale ?? typeScale;
        }
        borderWidth = primitive.borderWidth ?? borderWidth;
        shadowScale = primitive.shadowScale ?? shadowScale;
        reduceMotion ||= primitive.motion?.reduce === true;
        stiffnessScale = primitive.motion?.stiffnessScale ?? stiffnessScale;
      }
      for (const role of Object.keys(semanticAliases) as (keyof typeof semanticAliases)[]) {
        const color = layer?.semantic?.[role];
        if (color !== undefined) colors[semanticAliases[role]] = color;
      }
    }
  }
  return { scheme, colors, spacing, radii, fonts, borderWidth, shadowScale, typeScale, reduceMotion, stiffnessScale };
}

export const swirskiNativeThemePresets: Record<"classic" | "minimal" | "industrial", NativeSwirskiTheme> = {
  classic: {},
  minimal: {
    primitive: {
      spacing: { sm: 14, md: 21, lg: 25 }, borderWidth: 1, shadowScale: 0,
      radius: { sm: 6, md: 8, lg: 12 },
      typography: { body: "System", bodyBlack: "System", heading: "System", display: "System" },
    },
    light: { semantic: { background: "#f4f5f7", surface: "#ffffff", foreground: "#20252e", primary: "#254d80", primaryText: "#254d80", focus: "#254d80" } },
    dark: { semantic: { background: "#151923", surface: "#202633", foreground: "#f1f4fa", primary: "#294e80", primaryText: "#a7caff", focus: "#a7caff" } },
  },
  industrial: {
    primitive: {
      spacing: { sm: 15, md: 23, lg: 27 }, borderWidth: 2, shadowScale: 0.5,
      radius: { sm: 2, md: 3, lg: 4 }, typography: { scale: 0.95 },
    },
    light: { semantic: { background: "#e8e6de", surface: "#f7f5ef", foreground: "#262620", primary: "#3d5245", primaryText: "#3d5245", focus: "#3d5245" } },
    dark: { semantic: { background: "#1e211e", surface: "#2a2d28", foreground: "#f3efe1", primary: "#42594a", primaryText: "#bddac4", focus: "#dfbd68" } },
  },
};
