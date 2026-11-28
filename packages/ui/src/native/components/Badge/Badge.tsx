import { useNativeSwirskiTheme } from "../../system/theme";
import { forwardRef } from "react";
import type { ComponentRef, ReactNode } from "react";
import type {
  StyleProp,
  TextProps as RNTextProps,
  TextStyle,
} from "react-native";
import { Text as RNText } from "react-native";



export type NativeBadgeTone = "blue" | "yellow" | "red" | "white" | "black";
export type NativeBadgeVariant = "solid" | "outline" | "soft";
export type NativeBadgeSize = "sm" | "md" | "lg";

export type NativeBadgeProps = Omit<RNTextProps, "style"> & {
  children?: ReactNode;
  variant?: NativeBadgeVariant;
  tone?: NativeBadgeTone;
  size?: NativeBadgeSize;
  withShadow?: boolean;
  style?: StyleProp<TextStyle>;
};

const sizeStyles: Record<NativeBadgeSize, TextStyle> = {
  sm: { fontSize: 12, lineHeight: 12, paddingHorizontal: 8, paddingVertical: 4 },
  md: { fontSize: 14, lineHeight: 14, paddingHorizontal: 12, paddingVertical: 6 },
  lg: { fontSize: 16, lineHeight: 16, paddingHorizontal: 16, paddingVertical: 8 },
};

export const NativeBadge = forwardRef<
  ComponentRef<typeof RNText>,
  NativeBadgeProps
>(function NativeBadge(
  {
    children,
    variant = "solid",
    tone = "yellow",
    size = "md",
    withShadow = true,
    style,
    ...props
  },
  ref,
) {
  const { colors, fonts, radii, borderWidth, shadowScale } = useNativeSwirskiTheme();
  const solidToneStyles: Record<NativeBadgeTone, TextStyle> = {
    blue: { backgroundColor: colors.blue, color: colors.onBlue },
    yellow: { backgroundColor: colors.yellow, color: colors.onYellow },
    red: { backgroundColor: colors.red, color: colors.onRed },
    white: { backgroundColor: colors.surface, color: colors.ink },
    black: { backgroundColor: colors.ink, color: colors.surface },
  };

  const outlineToneStyles: Record<NativeBadgeTone, TextStyle> = {
    blue: { backgroundColor: colors.surface, color: colors.blueText },
    yellow: { backgroundColor: colors.surface, color: colors.ink },
    red: { backgroundColor: colors.surface, color: colors.redText },
    white: { backgroundColor: "transparent", borderColor: colors.surface, color: colors.surface },
    black: { backgroundColor: colors.surface, color: colors.ink },
  };

  const softToneStyles: Record<NativeBadgeTone, TextStyle> = {
    blue: { backgroundColor: "rgba(0, 87, 255, 0.15)", color: colors.blueText },
    yellow: { backgroundColor: "rgba(255, 212, 0, 0.35)", color: colors.ink },
    red: { backgroundColor: "rgba(255, 49, 49, 0.15)", color: colors.redText },
    white: { backgroundColor: "rgba(255, 255, 255, 0.25)", color: colors.surface },
    black: { backgroundColor: "rgba(11, 11, 12, 0.1)", color: colors.ink },
  };

  const variantToneStyles: Record<
    NativeBadgeVariant,
    Record<NativeBadgeTone, TextStyle>
  > = {
    solid: solidToneStyles,
    outline: outlineToneStyles,
    soft: softToneStyles,
  };

  return (
    <RNText
      ref={ref}
      style={[
        {
          alignSelf: "flex-start",
          borderColor: colors.ink,
          borderWidth: borderWidth / 2,
          borderRadius: radii.sm,
          fontFamily: fonts.bodyBlack,
          fontWeight: "900",
          letterSpacing: 0.4,
          textTransform: "uppercase",
        },
        withShadow
          ? {
              elevation: 3 * shadowScale,
              shadowColor: colors.shadow,
              shadowOffset: { width: 3 * shadowScale, height: 3 * shadowScale },
              shadowOpacity: 1,
              shadowRadius: 0,
            }
          : undefined,
        variantToneStyles[variant][tone],
        sizeStyles[size],
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
});

NativeBadge.displayName = "NativeBadge";

export default NativeBadge;
