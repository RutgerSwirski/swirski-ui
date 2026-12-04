export type SwirskiColorScheme = "light" | "dark";

export type SwirskiThemeTokens = {
  colorInk: string;
  colorPaper: string;
  colorSurface: string;
  colorMuted: string;
  colorBlue: string;
  colorYellow: string;
  colorRed: string;
  colorOnBlue: string;
  colorOnYellow: string;
  colorOnRed: string;
  colorBlueText: string;
  colorYellowText: string;
  colorRedText: string;
  colorWhite: string;
  colorBlack: string;
  colorShadow: string;
  colorFocus: string;
  borderWidth: string;
  shadowSm: string;
  shadowMd: string;
  shadowLg: string;
  fontBody: string;
  fontHeading: string;
  fontDisplay: string;
};

const defaultTokens: SwirskiThemeTokens = {
  colorInk: "#0B0B0C",
  colorPaper: "#F5F5F3",
  colorSurface: "#FFFFFF",
  colorMuted: "rgba(11, 11, 12, 0.68)",
  colorBlue: "#0057FF",
  colorYellow: "#FFD400",
  colorRed: "#FF3131",
  colorOnBlue: "#FFFFFF",
  colorOnYellow: "#0B0B0C",
  colorOnRed: "#0B0B0C",
  colorBlueText: "#0046D1",
  colorYellowText: "#735800",
  colorRedText: "#A91C1C",
  colorWhite: "#FFFFFF",
  colorBlack: "#0B0B0C",
  colorShadow: "#0B0B0C",
  colorFocus: "#0057FF",
  borderWidth: "4px",
  shadowSm: "calc(3px * var(--sw-shadow-scale, 1)) calc(3px * var(--sw-shadow-scale, 1)) 0 var(--sw-color-shadow)",
  shadowMd: "calc(6px * var(--sw-shadow-scale, 1)) calc(6px * var(--sw-shadow-scale, 1)) 0 var(--sw-color-shadow)",
  shadowLg: "calc(10px * var(--sw-shadow-scale, 1)) calc(10px * var(--sw-shadow-scale, 1)) 0 var(--sw-color-shadow)",
  fontBody: 'var(--font-inter, "Inter Variable", "Inter", system-ui, sans-serif)',
  fontHeading: 'var(--font-anton, "Anton", Impact, sans-serif)',
  fontDisplay: 'var(--font-bangers, "Bangers", Impact, fantasy)',
};

const darkTokens: Partial<SwirskiThemeTokens> = {
  colorInk: "#F7F7F2",
  colorPaper: "#121212",
  colorSurface: "#1D1D1F",
  colorMuted: "rgba(247, 247, 242, 0.68)",
  colorBlueText: "#82AAFF",
  colorYellowText: "#FFD400",
  colorRedText: "#FF7777",
  colorWhite: "#1D1D1F",
  colorBlack: "#F7F7F2",
  colorShadow: "#FFD400",
  colorFocus: "#FFD400",
};

export const tokenVariables: Record<keyof SwirskiThemeTokens, string> = {
  colorInk: "--sw-color-ink",
  colorPaper: "--sw-color-paper",
  colorSurface: "--sw-color-surface",
  colorMuted: "--sw-color-muted",
  colorBlue: "--sw-color-blue",
  colorYellow: "--sw-color-yellow",
  colorRed: "--sw-color-red",
  colorOnBlue: "--sw-color-on-blue",
  colorOnYellow: "--sw-color-on-yellow",
  colorOnRed: "--sw-color-on-red",
  colorBlueText: "--sw-color-blue-text",
  colorYellowText: "--sw-color-yellow-text",
  colorRedText: "--sw-color-red-text",
  colorWhite: "--sw-color-white",
  colorBlack: "--sw-color-black",
  colorShadow: "--sw-color-shadow",
  colorFocus: "--sw-color-focus",
  borderWidth: "--sw-border-width",
  shadowSm: "--sw-shadow-sm",
  shadowMd: "--sw-shadow-md",
  shadowLg: "--sw-shadow-lg",
  fontBody: "--sw-font-body",
  fontHeading: "--sw-font-heading",
  fontDisplay: "--sw-font-display",
};


export const swirskiDefaultTheme = defaultTokens;
export const swirskiDarkTheme = { ...defaultTokens, ...darkTokens };

const paletteAliases = {
  blue: "colorBlue", yellow: "colorYellow", red: "colorRed",
  white: "colorWhite", black: "colorBlack", neutral50: "colorPaper", neutral900: "colorInk",
} as const;

const semanticAliases = {
  primary: "colorBlue", onPrimary: "colorOnBlue", primaryText: "colorBlueText",
  secondary: "colorYellow", onSecondary: "colorOnYellow", secondaryText: "colorYellowText",
  danger: "colorRed", onDanger: "colorOnRed", dangerText: "colorRedText",
  background: "colorPaper", surface: "colorSurface", foreground: "colorInk",
  muted: "colorMuted", focus: "colorFocus",
} as const;

const semanticVariables = {
  accent: "--sw-color-accent", onAccent: "--sw-color-on-accent",
  success: "--sw-color-success", onSuccess: "--sw-color-on-success",
  warning: "--sw-color-warning", onWarning: "--sw-color-on-warning",
  information: "--sw-color-information", onInformation: "--sw-color-on-information",
  border: "--sw-color-border", disabled: "--sw-color-disabled", onDisabled: "--sw-color-on-disabled",
  overlay: "--sw-color-overlay",
} as const;

const typographyAliases = {
  body: "fontBody", heading: "fontHeading", display: "fontDisplay",
} as const;

const shadowAliases = { sm: "shadowSm", md: "shadowMd", lg: "shadowLg", color: "colorShadow" } as const;

const scaleVariables = {
  spacingUnit: "--sw-spacing-unit", typeScale: "--sw-type-scale",
} as const;

const radiusVariables = { sm: "--sw-radius-sm", md: "--sw-radius-md", lg: "--sw-radius-lg" } as const;
const motionVariables = { fast: "--sw-motion-fast", standard: "--sw-motion-standard", easing: "--sw-motion-ease" } as const;

const buttonVariables = {
  radius: "--sw-button-radius", weight: "--sw-button-weight", shadow: "--sw-button-shadow",
  heightSm: "--sw-button-height-sm", heightMd: "--sw-button-height-md", heightLg: "--sw-button-height-lg",
} as const;
const cardVariables = { radius: "--sw-card-radius", padding: "--sw-card-padding", shadow: "--sw-card-shadow" } as const;
const fieldVariables = { radius: "--sw-field-radius", shadow: "--sw-field-shadow", focusShadow: "--sw-field-focus-shadow" } as const;

type Values<T> = Partial<Record<keyof T, string>>;

export type SwirskiThemeLayer = Partial<SwirskiThemeTokens> & {
  primitive?: {
    palette?: Values<typeof paletteAliases>;
    /** Base spacing unit. Classic uses 0.25rem. */
    spacingUnit?: string;
    typography?: Values<typeof typographyAliases> & { scale?: number };
    borderWidth?: string;
    radius?: Values<typeof radiusVariables>;
    shadow?: Values<typeof shadowAliases> & { scale?: number };
    motion?: Values<typeof motionVariables> & { reduce?: boolean };
  };
  semantic?: Values<typeof semanticAliases & typeof semanticVariables>;
  components?: {
    button?: Values<typeof buttonVariables>;
    card?: Values<typeof cardVariables>;
    field?: Values<typeof fieldVariables>;
  };
  cssVariables?: Record<string, string>;
};

export type SwirskiTheme = SwirskiThemeLayer & {
  light?: SwirskiThemeLayer;
  dark?: SwirskiThemeLayer;
};

export function createSwirskiTheme(theme: SwirskiTheme = {}): SwirskiTheme {
  return theme;
}

function apply<T extends Record<string, string>>(
  target: Partial<Record<T[keyof T], string>>,
  names: T,
  source?: Partial<Record<keyof T, string>>,
) {
  if (!source) return;
  for (const key of Object.keys(names) as (keyof T)[]) {
    const value = source[key];
    if (value !== undefined) target[names[key]] = value;
  }
}

export function resolveSwirskiTheme(scheme: SwirskiColorScheme, themes: readonly SwirskiTheme[] = []) {
  const tokens = { ...(scheme === "dark" ? swirskiDarkTheme : swirskiDefaultTheme) };
  const variables: Record<string, string> = {};
  apply(variables, tokenVariables, tokens);
  const legacyNames = Object.keys(tokenVariables) as (keyof SwirskiThemeTokens)[];
  let reduced = false;

  for (const theme of themes) {
    for (const layer of [theme, theme[scheme]]) {
      if (!layer) continue;
      const { primitive, semantic, components, cssVariables } = layer;
      const legacy: Partial<SwirskiThemeTokens> = {};
      apply(legacy, paletteAliases, primitive?.palette);
      apply(legacy, typographyAliases, primitive?.typography);
      apply(legacy, shadowAliases, primitive?.shadow);
      if (primitive?.borderWidth !== undefined) legacy.borderWidth = primitive.borderWidth;
      apply(legacy, semanticAliases, semantic);
      for (const name of legacyNames) {
        if (layer[name] !== undefined) legacy[name] = layer[name];
      }
      apply(variables, tokenVariables, legacy);
      apply(variables, scaleVariables, {
        spacingUnit: primitive?.spacingUnit,
        typeScale: primitive?.typography?.scale?.toString(),
      });
      apply(variables, radiusVariables, primitive?.radius);
      apply(variables, motionVariables, primitive?.motion);
      apply(variables, semanticVariables, semantic);
      apply(variables, buttonVariables, components?.button);
      apply(variables, cardVariables, components?.card);
      apply(variables, fieldVariables, components?.field);
      if (primitive?.shadow?.scale !== undefined) variables["--sw-shadow-scale"] = String(primitive.shadow.scale);
      reduced ||= primitive?.motion?.reduce === true;
      Object.assign(variables, cssVariables);
    }
  }

  for (const token of legacyNames) tokens[token] = variables[tokenVariables[token]];
  return { tokens, variables, reduced };
}

export const swirskiThemePresets = {
  classic: createSwirskiTheme(),
  minimal: createSwirskiTheme({
    primitive: {
      spacingUnit: "0.22rem", borderWidth: "1px",
      radius: { sm: "6px", md: "8px", lg: "12px" },
      typography: { body: "system-ui, sans-serif", heading: "system-ui, sans-serif", display: "system-ui, sans-serif" },
      shadow: { sm: "none", md: "none", lg: "none", scale: 0 },
      motion: { fast: "120ms", standard: "160ms", easing: "ease-out" },
    },
    components: { button: { weight: "600" }, field: { focusShadow: "0 0 0 2px var(--sw-color-focus)" } },
    light: { semantic: {
      background: "#f4f5f7", surface: "#ffffff", foreground: "#20252e", border: "#535d6b",
      muted: "#4c5564", primary: "#254d80", primaryText: "#254d80", onPrimary: "#ffffff",
      secondary: "#dbe7f5", secondaryText: "#2d4e70", onSecondary: "#182b44", focus: "#254d80",
    } },
    dark: { semantic: {
      background: "#151923", surface: "#202633", foreground: "#f1f4fa", border: "#8994a8",
      muted: "#bcc7da", primary: "#294e80", primaryText: "#a7caff", onPrimary: "#ffffff",
      secondary: "#c9ddfa", secondaryText: "#c9ddfa", onSecondary: "#152b45", focus: "#a7caff",
    } },
  }),
  industrial: createSwirskiTheme({
    primitive: {
      spacingUnit: "0.24rem", borderWidth: "2px",
      radius: { sm: "2px", md: "3px", lg: "4px" },
      typography: { body: "ui-monospace, monospace", heading: "ui-monospace, monospace", display: "ui-monospace, monospace", scale: 0.95 },
      shadow: { sm: "1px 1px 0 var(--sw-color-shadow)", md: "2px 2px 0 var(--sw-color-shadow)", lg: "3px 3px 0 var(--sw-color-shadow)", scale: 0.5 },
    },
    light: { semantic: {
      background: "#e8e6de", surface: "#f7f5ef", foreground: "#262620", border: "#5a563e",
      muted: "#524e43", primary: "#3d5245", primaryText: "#3d5245", onPrimary: "#ffffff",
      secondary: "#dfbd68", secondaryText: "#64480f", onSecondary: "#2b200a", focus: "#3d5245",
    } },
    dark: { semantic: {
      background: "#1e211e", surface: "#2a2d28", foreground: "#f3efe1", border: "#9b997e",
      muted: "#cecab5", primary: "#42594a", primaryText: "#bddac4", onPrimary: "#ffffff",
      secondary: "#dfbd68", secondaryText: "#dfbd68", onSecondary: "#2b200a", focus: "#dfbd68",
    } },
  }),
  pop: createSwirskiTheme({
    primitive: {
      spacingUnit: "0.25rem", borderWidth: "4px",
      radius: { sm: "0px", md: "2px", lg: "4px" },
      shadow: {
        sm: "3px 3px 0 var(--sw-color-shadow)",
        md: "7px 7px 0 var(--sw-color-shadow)",
        lg: "12px 12px 0 var(--sw-color-shadow)",
      },
    },
    light: {
      primitive: { palette: { blue: "#6E35F2", yellow: "#B8F238", red: "#F2387C", black: "#171019", white: "#FFFDF6" } },
      semantic: {
        background: "#FFF3D6", surface: "#FFFDF6", foreground: "#171019", border: "#171019", muted: "#5C465B",
        primary: "#6E35F2", primaryText: "#5424C4", onPrimary: "#FFFFFF",
        secondary: "#B8F238", secondaryText: "#3B5700", onSecondary: "#171019",
        danger: "#F2387C", dangerText: "#B30C51", onDanger: "#171019", focus: "#5424C4",
        accent: "#FF4FB3", onAccent: "#171019", success: "#37B56A", onSuccess: "#071B0E",
        warning: "#FFD43B", onWarning: "#171019", information: "#50C8FF", onInformation: "#10202A",
        disabled: "#D9CFBE", onDisabled: "#51483E", overlay: "rgba(23,16,25,.72)",
      },
      colorShadow: "#171019",
    },
    dark: {
      primitive: { palette: { blue: "#986BFF", yellow: "#C9FF52", red: "#FF5B9B", black: "#FFF5D9", white: "#2A1930" } },
      semantic: {
        background: "#171019", surface: "#2A1930", foreground: "#FFF5D9", border: "#FFF5D9", muted: "#D7BCD3",
        primary: "#986BFF", primaryText: "#C2A9FF", onPrimary: "#171019",
        secondary: "#C9FF52", secondaryText: "#C9FF52", onSecondary: "#171019",
        danger: "#FF5B9B", dangerText: "#FF98C0", onDanger: "#171019", focus: "#C9FF52",
        accent: "#FF5FB8", onAccent: "#171019", success: "#5BDD88", onSuccess: "#102417",
        warning: "#FFE26A", onWarning: "#171019", information: "#74D6FF", onInformation: "#11232B",
        disabled: "#4B3B50", onDisabled: "#C8B8C6", overlay: "rgba(0,0,0,.76)",
      },
      colorShadow: "#C9FF52",
    },
  }),
  print: createSwirskiTheme({
    primitive: {
      spacingUnit: "0.25rem", borderWidth: "3px",
      radius: { sm: "0px", md: "0px", lg: "1px" },
      shadow: {
        sm: "2px 2px 0 var(--sw-color-shadow)",
        md: "5px 5px 0 var(--sw-color-shadow)",
        lg: "8px 8px 0 var(--sw-color-shadow)",
      },
    },
    light: {
      primitive: { palette: { blue: "#315C68", yellow: "#D4A72C", red: "#C83B2D", black: "#171713", white: "#F8F0DE" } },
      semantic: {
        background: "#EFE3C8", surface: "#F8F0DE", foreground: "#171713", border: "#171713", muted: "#5D594E",
        primary: "#315C68", primaryText: "#294F59", onPrimary: "#FFFFFF",
        secondary: "#D4A72C", secondaryText: "#684D00", onSecondary: "#171713",
        danger: "#C83B2D", dangerText: "#9E2B21", onDanger: "#FFFFFF", focus: "#315C68",
        accent: "#C83B2D", onAccent: "#FFFFFF", success: "#517348", onSuccess: "#FFFFFF",
        warning: "#D4A72C", onWarning: "#171713", information: "#51717A", onInformation: "#FFFFFF",
        disabled: "#D1C6AF", onDisabled: "#4F493F", overlay: "rgba(23,23,19,.72)",
      },
      colorShadow: "#171713",
    },
    dark: {
      primitive: { palette: { blue: "#8DB1BA", yellow: "#E6BD55", red: "#ED6B59", black: "#F2E6CF", white: "#26241E" } },
      semantic: {
        background: "#171713", surface: "#26241E", foreground: "#F2E6CF", border: "#F2E6CF", muted: "#CFC3AD",
        primary: "#8DB1BA", primaryText: "#A9CDD6", onPrimary: "#171713",
        secondary: "#E6BD55", secondaryText: "#E6BD55", onSecondary: "#171713",
        danger: "#ED6B59", dangerText: "#F28D7F", onDanger: "#171713", focus: "#E6BD55",
        accent: "#ED6B59", onAccent: "#171713", success: "#91B587", onSuccess: "#171713",
        warning: "#E6BD55", onWarning: "#171713", information: "#8DB1BA", onInformation: "#171713",
        disabled: "#49453B", onDisabled: "#C9BFAC", overlay: "rgba(0,0,0,.78)",
      },
      colorShadow: "#C83B2D",
    },
  }),
};
