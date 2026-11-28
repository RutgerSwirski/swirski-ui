import { namedComponent } from "../../../shared/contracts";
import { useNativeSwirskiTheme } from "../../system/theme";
import { forwardRef } from "react";
import type { ComponentRef, ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import { View } from "react-native";

export type NativeCardContentSize = "sm" | "md" | "lg";
export type NativeCardContentVariant = "default" | "flush";

export type NativeCardContentProps = Omit<ViewProps, "style"> & {
  children?: ReactNode;
  size?: NativeCardContentSize;
  variant?: NativeCardContentVariant;
  style?: StyleProp<ViewStyle>;
};

export const NativeCardContent = /* @__PURE__ */ namedComponent("NativeCardContent", () => forwardRef<
  ComponentRef<typeof View>,
  NativeCardContentProps
>(function NativeCardContent(
  { children, size = "md", variant = "default", style, ...props },
  ref,
) {
  const { spacing } = useNativeSwirskiTheme();
  const padding = size === "sm" ? spacing.sm : size === "lg" ? spacing.md : (spacing.sm + spacing.md) / 2;
  return (
    <View
      ref={ref}
      style={[{ minWidth: 0 }, variant === "default" && { padding }, style]}
      {...props}
    >
      {children}
    </View>
  );
}));

export default NativeCardContent;
