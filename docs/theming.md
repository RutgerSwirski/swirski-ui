# Theming

Classic is the default in light and dark mode. Components work without a
provider using the packaged stylesheet. Wrap a subtree in SwirskiProvider to
select a preset or configure the tokens that subtree uses.

```tsx
import { Button, SwirskiProvider, createSwirskiTheme, swirskiThemePresets } from "@swirski/ui";

const theme = createSwirskiTheme({
  primitive: {
    spacingUnit: "0.25rem",
    borderWidth: "2px",
    radius: { sm: "4px", md: "6px", lg: "8px" },
    typography: { body: "system-ui, sans-serif", scale: 1.05 },
    motion: { fast: "120ms", standard: "160ms", easing: "ease-out" },
  },
  semantic: {
    primary: "#234779", onPrimary: "#ffffff",
    primaryText: "#234779", focus: "#234779",
  },
  dark: { semantic: { primaryText: "#a7caff", focus: "#a7caff" } },
  components: { button: { radius: "10px", weight: "700" } },
});

<SwirskiProvider theme={swirskiThemePresets.minimal} colorScheme="dark">
  <SwirskiProvider theme={theme}>
    <Button>Save changes</Button>
  </SwirskiProvider>
</SwirskiProvider>
```

## Token layers

| Layer | Available tokens |
| --- | --- |
| Primitive palette | `blue`, `yellow`, `red`, `white`, `black`, `neutral50`, `neutral900` |
| Primitive layout and type | `spacingUnit`, `borderWidth`, `radius.sm/md/lg`, `typography.body/heading/display/scale` |
| Primitive shadows and motion | `shadow.sm/md/lg/color/scale`, `motion.fast/standard/easing/reduce` |
| Semantic | `primary`, `secondary`, `accent`, `success`, `warning`, `danger`, `information`, their `on…` foregrounds, `primaryText`, `secondaryText`, `dangerText`, `background`, `surface`, `foreground`, `muted`, `border`, `focus`, `disabled`, `onDisabled`, `overlay` |
| Component Button | `radius`, `weight`, `shadow`, `heightSm`, `heightMd`, `heightLg` |
| Component Card | `radius`, `padding`, `shadow` |
| Component Field controls | `radius`, `shadow`, `focusShadow` |

Use CSS lengths for web dimensions and durations for timings. Use a
unitless number for type and shadow scale. A shadow scale of zero removes
hard offsets. A custom `shadow.md` can supply any valid CSS box shadow.
`primaryText`, `secondaryText`, and `dangerText` color text on neutral
surfaces. The corresponding `on…` token colors text on filled surfaces.
Set each pair together when changing the background. Alerts also expose
`accent`, `success`, `warning`, and `information` tones.

Tokens apply where the component has a common design variable. Local dimensions,
patterns and illustrated cursor art can retain their own geometry.

## Inheritance and overrides

The provider resolves Classic, then parent providers from outermost to nearest,
then the current provider. Each theme applies its common values before its
selected `light` or `dark` overrides. Within one layer, primitive values are
applied first, semantic values next, then legacy flat keys and finally
`cssVariables`. Provider inline style is applied last. The nearest provider's
scheme wins. Omit `colorScheme` to inherit it. An independent root provider
starts in light mode.

Overlay portals use the nearest provider's portal host and share its tokens.
Changing a provider's theme or scheme preserves mounted child state. Supply the
same initial scheme on the server and client for hydration. Use an explicit
scheme on a nested provider if it should be independent of its parent scheme.

The existing flat keys and CSS variables remain supported. For example,
`semantic.primary` sets `--sw-color-blue`, `semantic.onPrimary` sets
`--sw-color-on-blue`, and `semantic.background` sets `--sw-color-paper`.
`useSwirskiTheme()` continues to return the resolved flat token object.
A theme's `cssVariables` can also set advanced values such as
`--sw-loader-bounce-duration`. Custom variables set on plain DOM descendants
follow the CSS cascade. Provider variables do not change Tailwind's own
spacing or theme variables.

## Presets and React Native

`swirskiThemePresets.classic` uses hard offsets and square corners.
`minimal` uses softer spacing, rounder corners, a system font, and subtle
focus rings. `industrial` uses muted greens and amber, monospace headings
and smaller offsets. Each preset supports light and dark mode.

React Native exports `NativeSwirskiProvider`, `useNativeSwirskiTheme` and
`swirskiNativeThemePresets` from `@swirski/ui/native`. Native uses numeric
spacing and radii, platform font families, native shadow offsets and spring
stiffness. It supports the palette, shared core semantic roles and scheme
overrides. CSS variables and web component overrides are web-only. Configure
native fonts before rendering using the existing font helpers.

Both platforms continue to honor the user's reduced-motion preference.
`primitive.motion.reduce` can opt a subtree into reduced motion. On web,
body-wide custom cursor replacement follows the OS preference and the existing
document-level reduced-motion attribute.

## Accessibility and migration

Check text against its actual rendered background. Aim for 4.5:1 for normal
text and 3:1 for large text. Check the control boundary and focus state against
adjacent colours where they carry meaning. Verify validation and selection with
labels or state cues as well as colour. Custom palettes need their own
contrast review. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
[WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)

Existing themes can keep using flat keys. Nested providers now inherit
unoverridden values and the active scheme. Set a scheme explicitly if a
subtree previously depended on the implicit light reset. Some previously
fixed colours on controls and overlay surfaces now follow the selected
scheme. Decorative artwork retains its original palette. [Baseline audit](theme-audit.md)
