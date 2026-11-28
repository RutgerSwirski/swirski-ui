import { namedComponent } from "../../../shared/contracts";
import { useNativeSwirskiTheme } from "../../system/theme";
import { forwardRef, useMemo } from "react";
import type { ComponentRef } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import { StyleSheet, View } from "react-native";

import {
  createPatternRange,
  isAccentIndex,
  type NativePatternSize,
  type NativePatternTone,
  type NativePatternVariant,
  usePatternLayout,
} from "../../system/patterns";

export type NativeDotGridVariant = NativePatternVariant;
export type NativeDotGridSize = NativePatternSize;
export type NativeDotGridTone = NativePatternTone;

export type NativeDotGridProps = Omit<ViewProps, "children" | "style"> & {
  color?: string;
  opacity?: number;
  spacing?: number;
  dotSize?: number;
  accentColor?: string;
  accentEvery?: number;
  accentDotSize?: number;
  /** @deprecated This has no effect on built-in styling. Use style to customize. */
  variant?: NativeDotGridVariant;
  /** @deprecated This has no effect on built-in styling. Use style to customize. */
  size?: NativeDotGridSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: NativeDotGridTone;
  style?: StyleProp<ViewStyle>;
};

export const NativeDotGrid = /* @__PURE__ */ namedComponent("NativeDotGrid", () => forwardRef<
  ComponentRef<typeof View>,
  NativeDotGridProps
>(function NativeDotGrid(
  {
    accentColor,
    accentDotSize = 3,
    accentEvery,
    color: colorProp,
    dotSize = 1.2,
    onLayout,
    opacity = 0.2,
    pointerEvents = "none",
    spacing = 13,
    style,
    variant: _variant = "default",
    size: _size = "md",
    tone: _tone = "default",
    ...props
  },
  ref,
) {
  const { colors } = useNativeSwirskiTheme();
  const color = colorProp ?? colors.ink;
  const { handleLayout, layout } = usePatternLayout(onLayout);
  const columns = useMemo(
    () => createPatternRange(layout.width, spacing),
    [layout.width, spacing],
  );
  const rows = useMemo(
    () => createPatternRange(layout.height, spacing),
    [layout.height, spacing],
  );

  return (
    <View
      ref={ref}
      onLayout={handleLayout}
      pointerEvents={pointerEvents}
      style={[styles.root, { opacity }, style]}
      {...props}
    >
      {rows.flatMap((row) =>
        columns.map((column) => {
          const accented =
            isAccentIndex(row, accentEvery) && isAccentIndex(column, accentEvery);
          const resolvedDotSize = accented ? accentDotSize : dotSize;

          return (
            <View
              key={`${row}-${column}`}
              style={[
                styles.dot,
                {
                  backgroundColor: accented ? accentColor ?? color : color,
                  borderRadius: resolvedDotSize / 2,
                  height: resolvedDotSize,
                  left: column * spacing,
                  top: row * spacing,
                  width: resolvedDotSize,
                },
              ]}
            />
          );
        }),
      )}
    </View>
  );
}));

const styles = StyleSheet.create({
  dot: {
    position: "absolute",
  },
  root: {
    ...StyleSheet.absoluteFillObject,
    height: "100%",
    overflow: "hidden",
    width: "100%",
  },
});

export default NativeDotGrid;
