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

### Semantic aliases and literal colours

Named tones describe component treatments. They may resolve through semantic
roles rather than literal paint. For example, NativeButton's solid `white`
tone uses `surface` with `foreground` text. Its solid `black` tone uses
`foreground` with `surface` text. Those pairs therefore adapt together in
dark mode. Blue, yellow and red filled tones use their paired on-colours.
The outline Card uses its surrounding foreground because its fill is transparent.
In a filled Card, default and low-emphasis text use the Card's readable
foreground where muted or subtle colours are unsuitable for that fill.

Native palette `white` and `black` remain literal slots in the built-in
schemes. Inverted native typography and the literal treatments of CardBadge
use those slots. Place explicitly inverted text on a compatible dark surface.
Legacy web `colorWhite` and `colorBlack` are scheme-relative CSS aliases.
Use an explicit literal colour in a custom palette or style when the content
must stay the same colour in both schemes. Changing a legacy palette slot
affects surfaces that actually consume that slot.

The native soft Badge derives its tint from six-digit hex colours. A custom
non-hex colour falls back to a transparent tint. Transparent and soft
treatments are checked against the preset background and expect an appropriate
backdrop in consumer compositions. Overrides still need a colour-pair review.

### Token coverage

Type scale also applies to web Card, Dialog, Drawer and mobile-menu headings.
The spacing unit applies to Select and DropdownMenu controls, Tabs, and
Accordion padding. Defaults preserve their original rem dimensions and
heading line heights. Fixed artwork, layout breakpoints, control minimum
sizes, and individual decoration dimensions can keep local values.

Web `onAccent`, `onSuccess`, `onWarning` and `onInformation` primarily serve
filled Alerts. Loader also uses selected semantic colour values for pixel
effects. Component-level Button, Card and Field tokens intentionally cover
their own surfaces. Native `focus`, `spacing.xl` and the `display` font slot
are available to consumers and have no built-in native component use yet.

### Native device verification

The automated contrast matrix resolves the actual component styles through
mocked React Native hosts. Check the built-in schemes on iOS and Android
devices or simulators before claiming native visual verification. Cover
white and black Button tones, filled and outline Cards, Badge variants,
typography and text scaling, font fallback, elevation and shadow rendering,
and a runtime scheme change. Exercise press feedback and system Reduce
Motion on each platform. Review focus and announcements with VoiceOver and
TalkBack where relevant.
