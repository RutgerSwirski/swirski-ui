import { namedComponent } from "../../../shared/contracts";
import { useNativeCardText } from "../Card/CardContext";
import { useNativeSwirskiTheme } from "../../system/theme";
import { forwardRef } from "react";
import type { ComponentRef, ReactNode } from "react";
import type {
  StyleProp,
  TextProps as RNTextProps,
  TextStyle,
} from "react-native";
import { Text as RNText } from "react-native";

import type { NativeThemeColors } from "../../system/theme";

export type NativeTextSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type NativeTextTone = "default" | "muted" | "subtle" | "inverted";
export type NativeTextWeight = "regular" | "medium" | "bold" | "black";
export type NativeTextVariant = "default" | "lead" | "caption";

export type NativeTextProps = Omit<RNTextProps, "style"> & {
  children?: ReactNode;
  variant?: NativeTextVariant;
  size?: NativeTextSize;
  tone?: NativeTextTone;
  weight?: NativeTextWeight;
  style?: StyleProp<TextStyle>;
};


const sizeStyles: Record<NativeTextSize, TextStyle> = {
  xs: { fontSize: 12, lineHeight: 20 },
  sm: { fontSize: 14, lineHeight: 24 },
  md: { fontSize: 16, lineHeight: 28 },
  lg: { fontSize: 18, lineHeight: 32 },
  xl: { fontSize: 20, lineHeight: 36 },
  "2xl": { fontSize: 24, lineHeight: 40 },
};

const toneStyles = (colors: NativeThemeColors): Record<NativeTextTone, TextStyle> => ({
  default: { color: colors.ink },
  muted: { color: colors.muted },
  subtle: { color: colors.subtle },
  inverted: { color: colors.white },
});

const weightStyles: Record<NativeTextWeight, TextStyle> = {
  regular: { fontWeight: "400" },
  medium: { fontWeight: "500" },
  bold: { fontWeight: "700" },
  black: { fontWeight: "900" },
};

const variantStyles: Record<NativeTextVariant, TextStyle> = {
  default: {},
  lead: { maxWidth: 680 },
  caption: { letterSpacing: 0.3, textTransform: "uppercase" },
};

export const NativeText = /* @__PURE__ */ namedComponent("NativeText", () => forwardRef<ComponentRef<typeof RNText>, NativeTextProps>(
  function NativeText(
    {
      children,
      variant = "default",
      size = "md",
      tone = "default",
      weight = "regular",
      style,
      ...props
    },
    ref,
  ) {
    const { colors, fonts, typeScale } = useNativeSwirskiTheme();
    const { textColor, accented } = useNativeCardText();
    return (
      <RNText
        ref={ref}
        style={[
          sizeStyles[size],
          { fontSize: Number(sizeStyles[size].fontSize) * typeScale, lineHeight: Number(sizeStyles[size].lineHeight) * typeScale },
          (tone === "default" || (accented && (tone === "muted" || tone === "subtle"))) && textColor ? { color: textColor } : toneStyles(colors)[tone],
          {
            ...weightStyles[weight],
            fontFamily: fonts[weight === "black" ? "bodyBlack" : weight === "bold" ? "bodyBold" : weight === "medium" ? "bodyMedium" : "body"],
          },
          variantStyles[variant],
          style,
        ]}
        {...props}
      >
        {children}
      </RNText>
    );
  },
));

export default NativeText;
