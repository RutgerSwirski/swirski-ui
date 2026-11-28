import { namedComponent } from "../../../shared/contracts";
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
import { useNativeCardText } from "./CardContext";

export type NativeCardTitleSize = "sm" | "md" | "lg";
export type NativeCardTitleTone = "default" | "muted" | "inverted";
export type NativeCardTitleVariant = "default" | "plain";

export type NativeCardTitleProps = Omit<RNTextProps, "style"> & {
  children?: ReactNode;
  variant?: NativeCardTitleVariant;
  size?: NativeCardTitleSize;
  tone?: NativeCardTitleTone;
  style?: StyleProp<TextStyle>;
};


const sizeStyles: Record<NativeCardTitleSize, TextStyle> = {
  sm: { fontSize: 24, lineHeight: 32 },
  md: { fontSize: 36, lineHeight: 40 },
  lg: { fontSize: 48, lineHeight: 48 },
};

const toneStyles = (colors: NativeThemeColors): Record<NativeCardTitleTone, TextStyle> => ({
  default: { color: colors.ink },
  muted: { color: colors.muted },
  inverted: { color: colors.white },
});

export const NativeCardTitle = /* @__PURE__ */ namedComponent("NativeCardTitle", () => forwardRef<
  ComponentRef<typeof RNText>,
  NativeCardTitleProps
>(function NativeCardTitle(
  { children, variant = "default", size = "md", tone, style, ...props },
  ref,
) {
  const { colors, fonts, typeScale } = useNativeSwirskiTheme();
  const { textTone: cardTextTone, textColor, accented } = useNativeCardText();
  const resolvedTone = tone ?? cardTextTone;

  return (
    <RNText
      ref={ref}
      accessibilityRole="header"
      style={[
        {
          fontFamily: fonts.heading,
          marginTop: 12,
          textTransform: "uppercase",
        },
        sizeStyles[size],
        { fontSize: Number(sizeStyles[size].fontSize) * typeScale, lineHeight: Number(sizeStyles[size].lineHeight) * typeScale },
        (tone === undefined || tone === "default" || (tone === "muted" && accented)) && textColor ? { color: textColor } : toneStyles(colors)[resolvedTone],
        variant === "plain" ? { textDecorationLine: "none" } : undefined,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}));

export default NativeCardTitle;
