import { namedComponent } from "../../../shared/contracts";
import { useNativeSwirskiTheme } from "../../system/theme";
import { forwardRef, useEffect, useMemo, useState } from "react";
import type { ComponentRef, ReactNode } from "react";
import type {
  GestureResponderEvent,
  PressableProps,
  ViewStyle,
} from "react-native";
import { Animated, Pressable } from "react-native";

import type { NativeThemeColors } from "../../system/theme";
import { usePressMotion } from "../../system/press-motion";
import { NativeCardProvider, useNativeCardText, type NativeCardResolvedTextTone } from "./CardContext";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const pressSpring = { damping: 16, mass: 0.8, stiffness: 420 };

export type NativeCardVariant = "elevated" | "flat" | "outline";
export type NativeCardSize = "sm" | "md" | "lg";
export type NativeCardTone = "default" | "white" | "yellow" | "blue" | "black";

export type NativeCardProps = Omit<PressableProps, "children" | "style"> & {
  children?: ReactNode;
  reduceMotion?: boolean;
  interactive?: boolean;
  withShadow?: boolean;
  variant?: NativeCardVariant;
  size?: NativeCardSize;
  tone?: NativeCardTone;
  style?: PressableProps["style"];
};

const shadowOffsets: Record<NativeCardSize, number> = {
  sm: 4,
  md: 8,
  lg: 12,
};

const toneStyles = (colors: NativeThemeColors): Record<NativeCardTone, ViewStyle> => ({
  default: { backgroundColor: colors.paper },
  white: { backgroundColor: colors.surface },
  yellow: { backgroundColor: colors.yellow },
  blue: { backgroundColor: colors.blue },
  black: { backgroundColor: colors.ink },
});

const variantStyles: Record<NativeCardVariant, ViewStyle> = {
  elevated: {},
  flat: {},
  outline: { backgroundColor: "transparent" },
};

function shadowStyle(offset: number, colors: NativeThemeColors): ViewStyle {
  return {
    elevation: offset,
    shadowColor: colors.shadow,
    shadowOffset: { width: offset, height: offset },
    shadowOpacity: 1,
    shadowRadius: 0,
  };
}

function textToneForCard(tone: NativeCardTone): NativeCardResolvedTextTone {
  return tone === "blue" || tone === "black" ? "inverted" : "default";
}

export const NativeCard = /* @__PURE__ */ namedComponent("NativeCard", () => forwardRef<
  ComponentRef<typeof Pressable>,
  NativeCardProps
>(function NativeCard(
  {
    accessibilityRole,
    children,
    disabled,
    interactive = true,
    onPress,
    onPressIn,
    onPressOut,
    reduceMotion,
    size = "md",
    style,
    tone = "default",
    variant = "elevated",
    withShadow,
    ...props
  },
  ref,
) {
  const theme = useNativeSwirskiTheme();
  const { colors, radii, borderWidth, shadowScale, stiffnessScale } = theme;
  const [isPressed, setIsPressed] = useState(false);
  const resolvedWithShadow = withShadow ?? variant === "elevated";
  const canShowPressFeedback = interactive && !disabled;
  const { progress: pressProgress, animate, reduced } = usePressMotion(canShowPressFeedback, { ...pressSpring, stiffness: pressSpring.stiffness * stiffnessScale }, reduceMotion || theme.reduceMotion);
  const shadowOffset = shadowOffsets[size] * shadowScale;
  const parentText = useNativeCardText();
  const filled = variant !== "outline";
  const textTone = filled ? textToneForCard(tone) : parentText.textTone;
  const accented = filled
    ? tone === "blue" || tone === "yellow" || tone === "black"
    : parentText.accented;
  const textColor = filled
    ? tone === "blue" ? colors.onBlue : tone === "yellow" ? colors.onYellow : tone === "black" ? colors.surface : colors.ink
    : parentText.textColor ?? colors.ink;
  const animatedFeedbackStyle = useMemo(
    () => ({
      transform: [
        {
          translateY: pressProgress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, resolvedWithShadow ? Math.min(8, shadowOffset) : 2],
          }),
        },
        {
          scale: pressProgress.interpolate({
            inputRange: [0, 1],
            outputRange: [1, resolvedWithShadow ? 0.99 : 0.98],
          }),
        },
      ],
    }),
    [pressProgress, resolvedWithShadow, shadowOffset],
  );

  useEffect(() => {
    if (!canShowPressFeedback) setIsPressed(false);
  }, [canShowPressFeedback]);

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
    <NativeCardProvider value={{ textTone, accented, textColor }}>
      <AnimatedPressable
        accessibilityRole={accessibilityRole ?? (onPress ? "button" : undefined)}
        disabled={disabled}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        ref={ref}
        style={[
          {
            borderColor: colors.ink,
            borderRadius: radii.lg,
            borderWidth,
            minWidth: 0,
            opacity: disabled ? 0.6 : 1,
            position: "relative",
          },
          toneStyles(colors)[tone],
          variantStyles[variant],
          resolvedWithShadow ? shadowStyle(shadowOffset, colors) : undefined,
          canShowPressFeedback && !reduced && animatedFeedbackStyle,
          canShowPressFeedback && reduced && isPressed && { opacity: 0.88 },
          isPressed && canShowPressFeedback && resolvedWithShadow
            ? shadowStyle(Math.min(4, shadowOffset), colors)
            : undefined,
          typeof style === "function" ? style(pressableState) : style,
        ]}
        {...props}
      >
        {children}
      </AnimatedPressable>
    </NativeCardProvider>
  );
}));

export default NativeCard;
