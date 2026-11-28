import { namedComponent } from "../../../shared/contracts";
import { useNativeSwirskiTheme } from "../../system/theme";
import { forwardRef, useEffect, useMemo, useState } from "react";
import type { ComponentRef, ReactNode } from "react";
import type {
  GestureResponderEvent,
  PressableProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";
import { Animated, Pressable, Text } from "react-native";

import { resolveButtonStyleConfig, type SharedButtonProps } from "../../../shared/contracts";
import { swirskiTypography } from "../../../shared/tokens";
import { usePressMotion } from "../../system/press-motion";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const pressSpring = { damping: 14, mass: 0.7, stiffness: 520 };

export type NativeButtonProps = SharedButtonProps &
  Omit<PressableProps, "children" | "style"> & {
    children?: ReactNode;
    reduceMotion?: boolean;
    loading?: boolean;
    style?: PressableProps["style"];
    textStyle?: StyleProp<TextStyle>;
  };

function getButtonStyles({
  disabled,
  size = "md",
  tone = "blue",
  variant = "solid",
  withShadow = true,
}: Pick<NativeButtonProps, "disabled" | "size" | "tone" | "variant" | "withShadow">,
  theme: ReturnType<typeof useNativeSwirskiTheme>,
) {
  const { colors, radii, spacing, fonts, borderWidth, shadowScale, typeScale } = theme;
  const { variant: normalizedVariant, tone: normalizedTone } = resolveButtonStyleConfig({
    variant,
    tone,
  });

  const sizeConfig = swirskiTypography.button[size];
  const baseStyle: ViewStyle = {
    alignItems: "center",
    borderColor: colors.ink,
    borderRadius: radii.md,
    borderWidth,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: size === "sm" ? 40 : size === "lg" ? 56 : 48,
    opacity: disabled ? 0.6 : 1,
    paddingHorizontal: size === "sm" ? spacing.sm : size === "lg" ? spacing.lg : spacing.md,
    paddingVertical: size === "sm" ? 8 : size === "lg" ? 12 : 10,
  };

  const variantStyles: Record<string, ViewStyle> = {
    solid: {
      backgroundColor:
        normalizedTone === "blue"
          ? colors.blue
          : normalizedTone === "yellow"
            ? colors.yellow
            : normalizedTone === "red"
              ? colors.red
              : normalizedTone === "white"
                ? colors.surface
                : colors.ink,
      borderColor: colors.ink,
    },
    outline: {
      backgroundColor: colors.surface,
      borderColor: colors.ink,
    },
    ghost: {
      backgroundColor: "transparent",
      borderColor: "transparent",
    },
  };

  const solidForeground = {
    blue: colors.onBlue, yellow: colors.onYellow, red: colors.onRed,
    white: colors.ink, black: colors.surface,
  };
  const accentForeground = {
    blue: colors.blueText, yellow: colors.yellowText, red: colors.redText,
    white: colors.ink, black: colors.ink,
  };

  return {
    containerStyle: {
      ...baseStyle,
      ...variantStyles[normalizedVariant],
      ...(withShadow && normalizedVariant !== "ghost"
        ? {
            shadowColor: colors.shadow,
            shadowOffset: { width: 6 * shadowScale, height: 6 * shadowScale },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: 6 * shadowScale,
          }
        : {}),
    },
    textStyle: {
      ...sizeConfig,
      fontFamily: fonts.bodyBlack,
      fontSize: sizeConfig.fontSize * typeScale,
      lineHeight: sizeConfig.lineHeight * typeScale,
      color: (normalizedVariant === "solid" ? solidForeground : accentForeground)[normalizedTone],
    },
  };
}

export const NativeButton = /* @__PURE__ */ namedComponent("NativeButton", () => forwardRef<ComponentRef<typeof Pressable>, NativeButtonProps>(
  function NativeButton(
    {
      children,
      disabled: disabledProp,
      loading = false,
      accessibilityState,
      size = "md",
      tone = "blue",
      variant = "solid",
      withShadow = true,
      accessibilityLabel,
      onPressIn,
      onPressOut,
      reduceMotion,
      style,
      textStyle: textStyleProp,
      ...props
    },
    ref,
  ) {
    const theme = useNativeSwirskiTheme();
    const disabled = disabledProp || loading;
    const [isPressed, setIsPressed] = useState(false);
    const { progress: pressProgress, animate, reduced } = usePressMotion(!disabled, { ...pressSpring, stiffness: pressSpring.stiffness * theme.stiffnessScale }, reduceMotion || theme.reduceMotion);
    const { containerStyle, textStyle } = getButtonStyles({
      disabled,
      size,
      tone,
      variant,
      withShadow,
    }, theme);
    const { variant: normalizedVariant } = resolveButtonStyleConfig({
      variant,
      tone,
    });
    const usesShadowFeedback = withShadow && normalizedVariant !== "ghost";
    const animatedFeedbackStyle = useMemo(
      () => ({
        transform: usesShadowFeedback
          ? [
              {
                translateX: pressProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 6],
                }),
              },
              {
                translateY: pressProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 6],
                }),
              },
              {
                scale: pressProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.99],
                }),
              },
            ]
          : [
              {
                scale: pressProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.98],
                }),
              },
            ],
      }),
      [pressProgress, usesShadowFeedback],
    );

    useEffect(() => {
      if (disabled) setIsPressed(false);
    }, [disabled]);

    const handlePressIn = (event: GestureResponderEvent) => {
      setIsPressed(true);
      animate(1);
      onPressIn?.(event);
    };

    const handlePressOut = (event: GestureResponderEvent) => {
      setIsPressed(false);
      animate(0);
      onPressOut?.(event);
    };

    const pressableState = useMemo(
      () => ({
        pressed: isPressed,
      }),
      [isPressed],
    );

    return (
      <AnimatedPressable
        ref={ref}
        accessibilityLabel={accessibilityLabel ?? (typeof children === "string" ? children : undefined)}
        accessibilityRole="button"
        accessibilityState={{ ...accessibilityState, disabled: disabled || accessibilityState?.disabled, busy: loading || accessibilityState?.busy }}
        disabled={disabled}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          containerStyle,
          !reduced && animatedFeedbackStyle,
          reduced && isPressed && !disabled && { opacity: 0.88 },
          isPressed && usesShadowFeedback
            ? {
                elevation: 0,
                shadowOffset: { width: 0, height: 0 },
              }
            : undefined,
          typeof style === "function" ? style(pressableState) : style,
        ]}
        {...props}
      >
        <Text style={[textStyle, textStyleProp]}>{children}</Text>
      </AnimatedPressable>
    );
  },
));

export default NativeButton;
