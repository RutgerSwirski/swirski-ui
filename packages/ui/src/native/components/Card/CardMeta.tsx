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

export type NativeCardMetaSize = "sm" | "md";
export type NativeCardMetaTone = "default" | "muted" | "inverted";
export type NativeCardMetaVariant = "default" | "plain";

export type NativeCardMetaProps = Omit<RNTextProps, "style"> & {
  children?: ReactNode;
  variant?: NativeCardMetaVariant;
  size?: NativeCardMetaSize;
  tone?: NativeCardMetaTone;
  style?: StyleProp<TextStyle>;
};


const sizeStyles: Record<NativeCardMetaSize, TextStyle> = {
  sm: { fontSize: 12, lineHeight: 16 },
  md: { fontSize: 14, lineHeight: 20 },
};

const toneStyles = (colors: NativeThemeColors): Record<NativeCardMetaTone, TextStyle> => ({
  default: { color: colors.ink },
  muted: { color: colors.muted },
  inverted: { color: colors.white },
});

export const NativeCardMeta = /* @__PURE__ */ namedComponent("NativeCardMeta", () => forwardRef<
  ComponentRef<typeof RNText>,
  NativeCardMetaProps
>(function NativeCardMeta(
  { children, size = "sm", tone, style, ...props },
  ref,
) {
  const { colors, fonts, typeScale } = useNativeSwirskiTheme();
  const { textTone: cardTextTone, textColor, accented } = useNativeCardText();
  const resolvedTone = tone ?? cardTextTone;

  return (
    <RNText
      ref={ref}
      style={[
        {
          fontFamily: fonts.bodyBlack,
          fontWeight: "900",
          marginTop: 24,
          textTransform: "uppercase",
        },
        sizeStyles[size],
        { fontSize: Number(sizeStyles[size].fontSize) * typeScale, lineHeight: Number(sizeStyles[size].lineHeight) * typeScale },
        (tone === undefined || tone === "default" || (tone === "muted" && accented)) && textColor ? { color: textColor } : toneStyles(colors)[resolvedTone],
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}));

export default NativeCardMeta;
