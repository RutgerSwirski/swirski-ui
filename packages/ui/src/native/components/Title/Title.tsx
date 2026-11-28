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

export type NativeTitleOrder = 1 | 2 | 3 | 4 | 5 | 6;
export type NativeTitleSize =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";
export type NativeTitleTone = "default" | "muted" | "inverted";
export type NativeTitleVariant = "default" | "plain";

export type NativeTitleProps = Omit<RNTextProps, "style"> & {
  children?: ReactNode;
  order?: NativeTitleOrder;
  variant?: NativeTitleVariant;
  size?: NativeTitleSize;
  tone?: NativeTitleTone;
  style?: StyleProp<TextStyle>;
};


const sizeStyles: Record<NativeTitleSize, TextStyle> = {
  display: { fontSize: 60, lineHeight: 54 },
  h1: { fontSize: 48, lineHeight: 48 },
  h2: { fontSize: 36, lineHeight: 36 },
  h3: { fontSize: 30, lineHeight: 38 },
  h4: { fontSize: 24, lineHeight: 30 },
  h5: { fontSize: 20, lineHeight: 25 },
  h6: { fontSize: 18, lineHeight: 23 },
};

const toneStyles = (colors: NativeThemeColors): Record<NativeTitleTone, TextStyle> => ({
  default: { color: colors.ink },
  muted: { color: colors.muted },
  inverted: { color: colors.white },
});

function sizeForOrder(order: NativeTitleOrder): NativeTitleSize {
  return `h${order}` as NativeTitleSize;
}

export const NativeTitle = /* @__PURE__ */ namedComponent("NativeTitle", () => forwardRef<
  ComponentRef<typeof RNText>,
  NativeTitleProps
>(function NativeTitle(
  {
    children,
    order = 1,
    variant = "default",
    size,
    tone = "default",
    style,
    ...props
  },
  ref,
) {
  const { colors, fonts, typeScale } = useNativeSwirskiTheme();
  const { textColor, accented } = useNativeCardText();
  const resolvedSize = size ?? sizeForOrder(order);

  return (
    <RNText
      ref={ref}
      accessibilityRole="header"
      style={[
        variant === "default"
          ? {
              fontFamily: fonts.heading,
              textTransform: "uppercase",
            }
          : { fontFamily: fonts.body },
        sizeStyles[resolvedSize],
        { fontSize: Number(sizeStyles[resolvedSize].fontSize) * typeScale, lineHeight: Number(sizeStyles[resolvedSize].lineHeight) * typeScale },
        (tone === "default" || (accented && (tone === "muted"))) && textColor ? { color: textColor } : toneStyles(colors)[tone],
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}));

export default NativeTitle;
