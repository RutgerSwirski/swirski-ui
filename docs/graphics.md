# Swirski Graphics

The [graphics showcase](../apps/docs/app/examples/graphics/page.tsx) combines print-inspired type, die-cut labels, a textile photo study, and existing Card, Figure and ImageFrame components. Use these treatments where they support a headline, announcement, or editorial composition.

## Install

With the npm package, import `@swirski/ui/styles.css` once and use named imports. The graphic primitives render in Server Components, including the animated Marquee. SwirskiProvider keeps its existing client boundary for nested themes and portals.

```tsx
import { HeroTitle, Marquee, Separator, Sticker } from "@swirski/ui";

export default function Announcement() {
  return (
    <section>
      <Sticker shape="starburst" tone="yellow" rotation={-12}>New</Sticker>
      <HeroTitle variant="outline">The workshop edition</HeroTitle>
      <Separator variant="stitch" decorative />
      <Marquee>Reclaimed fabrics ✳ Made by hand ✳</Marquee>
    </section>
  );
}
```

For source installs, use `swirski add sticker marquee halftone checkerboard shape highlight-text hero-title separator` with a CLI snapshot that includes these entries. The shadcn registry exposes the same slugs after the docs deployment. For example, run `pnpm dlx shadcn@latest add https://ui.swirski.dev/r/sticker.json`. Both source workflows install shared helpers and the base stylesheet. Compile that stylesheet with Tailwind CSS v4.

## Composition and accessibility

- **Sticker** takes short text. Choose rectangle, circle, starburst, scalloped or polygon, then a solid, outline or stamp finish. The two clipped layers give the border the same silhouette as the face. The outer wrapper casts the optional hard shadow.
- **Title and HeroTitle** share outline, offset, highlight, inverse and underline variants. Heading levels remain independent of styling. **HighlightText** handles shorter inline phrases in body copy or headings.
- **Halftone and Checkerboard** are decorative layers. Position them inside a relative wrapper with a defined size. Halftone uses staggered dot sizes and can fade in a chosen direction. Use low opacity behind text or controls.
- **Shape** renders a single SVG without generated IDs. Supply `label` if the shape conveys information. Pair decorative shapes with text when the design communicates a status.
- **Marquee** animates plain text or numbers and uses a native checkbox to pause and resume. The repeat is hidden from assistive technology. Rich children, `animated={false}`, and zero speed render static content. Reduced-motion preferences and the provider’s motion override make the full message readable in place. Speed changes the loop duration relative to its default, so physical pixels per second vary with content width.
- **Separator** keeps separator semantics by default. Pass `decorative` for purely visual accents such as a stitch on a photo frame.
- **Pop and Print** are web presets in `swirskiThemePresets`. Pop uses purple, lime and pink. Print uses paper, vermilion and muted teal. Both use the same semantic roles as existing presets and provide light and dark schemes.

The showcase photograph was generated for this example. The components themselves require no image assets. The photograph prompt was an overhead editorial close-up of an upcycled chore jacket in indigo, vermilion and mustard, with irregular white stitching on cream studio paper in directional sunlight.

## Review

The showcase was checked in Chromium at 320, 390, 768, 1440 and 1920 px. See the [desktop capture](screenshots/graphics-desktop.webp) and [mobile capture](screenshots/graphics-mobile.webp). Browser automation checks the native pause control and reduced motion. A manual screen-reader and physical-device pass remains part of release readiness.
