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

export type NativeCardBadgeTone = "white" | "yellow" | "blue" | "red" | "black";
export type NativeCardBadgeVariant = "solid" | "outline";
export type NativeCardBadgeSize = "sm" | "md";
export type NativeCardBadgePosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type NativeCardBadgeProps = Omit<RNTextProps, "style"> & {
  children?: ReactNode;
  variant?: NativeCardBadgeVariant;
  size?: NativeCardBadgeSize;
  tone?: NativeCardBadgeTone;
  position?: NativeCardBadgePosition;
  style?: StyleProp<TextStyle>;
};

const toneStyles = (colors: NativeThemeColors): Record<NativeCardBadgeTone, TextStyle> => ({
  white: { backgroundColor: colors.white, color: colors.black },
  yellow: { backgroundColor: colors.yellow, color: colors.onYellow },
  blue: { backgroundColor: colors.blue, color: colors.onBlue },
  red: { backgroundColor: colors.red, color: colors.onRed },
  black: { backgroundColor: colors.black, color: colors.white },
});

const sizeStyles: Record<NativeCardBadgeSize, TextStyle> = {
  sm: { fontSize: 14, lineHeight: 20, paddingHorizontal: 8, paddingVertical: 4 },
  md: { fontSize: 16, lineHeight: 24, paddingHorizontal: 12, paddingVertical: 6 },
};

const positionStyles: Record<NativeCardBadgePosition, TextStyle> = {
  "top-left": { left: 12, top: 12 },
  "top-right": { right: 12, top: 12 },
  "bottom-left": { bottom: 12, left: 12 },
  "bottom-right": { bottom: 12, right: 12 },
};

export const NativeCardBadge = /* @__PURE__ */ namedComponent("NativeCardBadge", () => forwardRef<
  ComponentRef<typeof RNText>,
  NativeCardBadgeProps
>(function NativeCardBadge(
  {
    children,
    variant = "solid",
    size = "sm",
    tone = "white",
    position = "top-left",
    style,
    ...props
  },
  ref,
) {
  const { colors, fonts, borderWidth, radii, shadowScale } = useNativeSwirskiTheme();
  const { textTone: cardTextTone, textColor } = useNativeCardText();
  const outlineColor =
    textColor ?? (cardTextTone === "inverted" ? colors.white : colors.ink);

  return (
    <RNText
      ref={ref}
      style={[
        {
          borderColor: colors.black,
          borderWidth: borderWidth / 2,
          borderRadius: radii.sm,
          elevation: 2,
          fontFamily: fonts.heading,
          letterSpacing: 0,
          maxWidth: "88%",
          position: "absolute",
          shadowColor: colors.shadow,
          shadowOffset: { width: 2 * shadowScale, height: 2 * shadowScale },
          shadowOpacity: 1,
          shadowRadius: 0,
          textTransform: "uppercase",
          transform: [{ rotate: "-3deg" }],
          zIndex: 20,
        },
        positionStyles[position],
        variant === "solid"
          ? toneStyles(colors)[tone]
          : { backgroundColor: "transparent", color: outlineColor },
        sizeStyles[size],
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}));

export default NativeCardBadge;
