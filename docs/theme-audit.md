# Theme audit baseline

Audit baseline is `1628e23`, after the form-system merge. The visual reference was captured in Chromium at 800 × 850 with the package fonts loaded. It includes Button, Card, navigation, form controls, Badge, Progress, Loader and Skeleton in light and dark schemes.

- Classic medium Button used a blue `#0057ff` surface, white text, 14px font size, 24px inline padding, 4px border, square corners and a 6px hard offset shadow. Its rendered height was 52px. The shadow was ink in light mode and yellow in dark mode.
- The packed baseline also checked default contrast, scoped utilities, and a dark Dialog portal with an overridden focus colour.

## Existing token sources

| Surface | Baseline |
| --- | --- |
| Web provider | Flat colour aliases, three hard shadows, border width, and body, heading and display font stacks. A second set of defaults lived in the stylesheet for provider-free components. |
| Web motion | Fast and standard duration variables, four fixed Loader animation timings, opt-in class markers and scoped reduced-motion rules. |
| Web sizing | Tailwind spacing, fixed offsets and font-size utilities, plus local variables for AppShell and Loader. Square corners predominated. |
| React Native | Static brand colours, numeric spacing and radii, font helpers and two independent Button and Card spring definitions. There was no provider for native component styling. |
| Colour gaps | The search covered all exported visual modules. The most visible literal colours were in Avatar, Slider, Progress, Skeleton, Tooltip, Toast, Loader, and decorative media and cursor components. |
| Inheritance | Each web provider re-applied the full defaults and implicitly started in light mode. The portal host already stayed inside the theme subtree. |

The full CSS variable inventory below is the static source snapshot. Component-specific chrome and SVG illustration details are distinct from the shared theme.

```text
--sw-app-shell-content-padding
--sw-app-shell-navbar-height
--sw-border-width
--sw-color-black
--sw-color-blue
--sw-color-blue-text
--sw-color-focus
--sw-color-ink
--sw-color-muted
--sw-color-on-blue
--sw-color-on-red
--sw-color-on-yellow
--sw-color-paper
--sw-color-red
--sw-color-red-text
--sw-color-shadow
--sw-color-surface
--sw-color-white
--sw-color-yellow
--sw-color-yellow-text
--sw-font-body
--sw-font-display
--sw-font-heading
--sw-loader-accent
--sw-loader-bar-h
--sw-loader-bar-w
--sw-loader-delay
--sw-loader-gap
--sw-loader-main
--sw-loader-pixel
--sw-loader-shadow
--sw-motion-fast
--sw-motion-standard
--sw-shadow-lg
--sw-shadow-md
--sw-shadow-sm
```


## Comparison after token migration

The same Chromium light capture matched all 680,000 pixels. The dark capture
changed 6,496 pixels in the lower control area where formerly fixed
surfaces follow the dark palette. The sampled Button's size, border, radius,
foreground, background and shadow matched the baseline for both schemes.
