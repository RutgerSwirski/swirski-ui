import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { NativeBadge } from "../components/Badge";
import { NativeButton } from "../components/Button";
import { NativeCard, NativeCardBadge, NativeCardMeta, NativeCardTitle } from "../components/Card";
import { NativeText } from "../components/Text";
import { NativeTitle } from "../components/Title";
import { NativeSwirskiProvider, swirskiNativeThemePresets, useNativeSwirskiTheme } from "./theme";

vi.mock("./press-motion", () => ({
  usePressMotion: () => ({ progress: { interpolate: () => 0 }, animate: vi.fn(), reduced: true }),
}));

vi.mock("react-native", async () => {
  const { forwardRef } = await import("react");
  const Surface = forwardRef<HTMLDivElement, { style?: unknown[]; children?: ReactNode }>(
    ({ style, children }, ref) => {
      const styles = Object.assign({}, ...[style].flat(Infinity).filter(Boolean));
      return <div ref={ref} data-native-style={JSON.stringify(styles)}>{children}</div>;
    },
  );
  return {
    View: Surface, Text: Surface, Pressable: Surface,
    Animated: { createAnimatedComponent: (component: unknown) => component },
    Platform: { select: (options: { default: string }) => options.default },
  };
});

type RGB = [number, number, number];

function channels(color: string): [number, number, number, number] {
  if (color.startsWith("#")) {
    const values = [1, 3, 5].map((index) => Number.parseInt(color.slice(index, index + 2), 16));
    return [values[0], values[1], values[2], 1];
  }
  if (color === "transparent") return [0, 0, 0, 0];
  const values = color.match(/[\d.]+/g)?.map(Number);
  if (!values || values.length < 3) throw new Error(`Unexpected colour ${color}`);
  return [values[0], values[1], values[2], values[3] ?? 1];
}

function blend(color: string, background: RGB): RGB {
  const [red, green, blue, alpha] = channels(color);
  return [red, green, blue].map((value, i) => value * alpha + background[i] * (1 - alpha)) as RGB;
}

function luminance(color: RGB) {
  const weights = [0.2126, 0.7152, 0.0722];
  return color.reduce((sum, channel, i) => {
    const v = channel / 255;
    return sum + weights[i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  }, 0);
}

function checkSample(sample: HTMLElement) {
  const ancestors: HTMLElement[] = [];
  for (let node: HTMLElement | null = sample; node; node = node.parentElement) ancestors.unshift(node);
  let background: RGB = [255, 255, 255];
  let foreground: string | undefined;
  for (const node of ancestors) {
    const style = JSON.parse(node.dataset.nativeStyle ?? "{}");
    if (style.backgroundColor) background = blend(style.backgroundColor, background);
    foreground = style.color ?? foreground;
  }
  if (!foreground) throw new Error(`No foreground for ${sample.dataset.sample}`);
  const light = luminance(blend(foreground, background));
  const dark = luminance(background);
  const ratio = (Math.max(light, dark) + 0.05) / (Math.min(light, dark) + 0.05);
  expect(ratio, sample.dataset.sample).toBeGreaterThanOrEqual(4.5);
}

const tones = ["blue", "yellow", "red", "white", "black"] as const;
const cardTones = ["default", "white", "yellow", "blue", "black"] as const;
function Sample({ name }: { name: string }) {
  return <span data-sample={name}>{name}</span>;
}

function Samples() {
  const { colors } = useNativeSwirskiTheme();
  return (
    <div data-native-style={JSON.stringify({ backgroundColor: colors.paper })}>
      {tones.flatMap((tone) => [
        ...(["solid", "outline", "ghost"] as const).map((variant) =>
          <NativeButton key={tone + variant} tone={tone} variant={variant}>
            <Sample name={`Button ${tone} ${variant}`} />
          </NativeButton>),
        ...(["solid", "outline", "soft"] as const).map((variant) =>
          <NativeBadge key={tone + variant + "-badge"} tone={tone} variant={variant}>
            <Sample name={`Badge ${tone} ${variant}`} />
          </NativeBadge>),
      ])}
      {cardTones.flatMap((tone) => (["flat", "outline", "elevated"] as const).map((variant) =>
        <NativeCard key={tone + variant} tone={tone} variant={variant}>
          <NativeCardTitle><Sample name={`CardTitle ${tone} ${variant}`} /></NativeCardTitle>
          <NativeCardMeta tone="muted"><Sample name={`CardMeta ${tone} ${variant}`} /></NativeCardMeta>
          <NativeText tone="subtle"><Sample name={`Card Text ${tone} ${variant}`} /></NativeText>
          <NativeTitle><Sample name={`Card Title ${tone} ${variant}`} /></NativeTitle>
          <NativeCardBadge variant="outline"><Sample name={`CardBadge ${tone} outline`} /></NativeCardBadge>
        </NativeCard>))}
      {tones.map((tone) => <NativeCardBadge key={tone} tone={tone}><Sample name={`CardBadge ${tone} solid`} /></NativeCardBadge>)}
      {(["default", "muted", "subtle"] as const).map((tone) =>
        <NativeText key={tone} tone={tone}><Sample name={`Text ${tone}`} /></NativeText>)}
      <NativeTitle tone="muted"><Sample name="Title muted" /></NativeTitle>
      <div data-native-style={JSON.stringify({ backgroundColor: "#0b0b0c" })}>
        <NativeText tone="inverted"><Sample name="Text on literal dark surface" /></NativeText>
        <NativeTitle tone="inverted"><Sample name="Title on literal dark surface" /></NativeTitle>
      </div>
    </div>
  );
}

const matrices = Object.entries(swirskiNativeThemePresets).flatMap(([preset, theme]) =>
  (["light", "dark"] as const).map((scheme) => ({ preset, scheme, theme })));

it.each(matrices)("keeps native foregrounds readable in $preset $scheme", ({ scheme, theme }) => {
  const { container } = render(<NativeSwirskiProvider colorScheme={scheme} theme={theme}><Samples /></NativeSwirskiProvider>);
  for (const sample of container.querySelectorAll<HTMLElement>("[data-sample]")) checkSample(sample);
});

it("uses the scheme-relative surface pairs for solid white and black Buttons", () => {
  const { container } = render(
    <NativeSwirskiProvider colorScheme="dark">
      <NativeButton tone="white"><Sample name="white" /></NativeButton>
      <NativeButton tone="black"><Sample name="black" /></NativeButton>
    </NativeSwirskiProvider>,
  );
  for (const [tone, background, foreground] of [
    ["white", "#1d1d1f", "#f7f7f2"],
    ["black", "#f7f7f2", "#1d1d1f"],
  ]) {
    const text = container.querySelector<HTMLElement>(`[data-sample="${tone}"]`)?.parentElement;
    expect(JSON.parse(text?.dataset.nativeStyle ?? "{}").color).toBe(foreground);
    expect(JSON.parse(text?.parentElement?.dataset.nativeStyle ?? "{}").backgroundColor).toBe(background);
  }
});
