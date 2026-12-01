# Editorial and commerce presentation

Install the package with `pnpm add @swirski/ui` and import `@swirski/ui/styles.css` once. The source registry entries are `text-link`, `section`, `figure`, `card`, `skeleton`, and `key-value-list`.

Studio’s commercial audit identified reusable styles for framework links, product-photo crops and captions, and dense numeric summaries. Use TextLink with a plain anchor or compose Next Link:

```tsx
<TextLink href="/pieces" renderLink={(props) => <Link {...props} />}>
  Browse pieces
</TextLink>
```

Keep inline links visually distinguishable from surrounding prose. The default persistent underline works independently of colour and remains visible on touch devices.

Compose a labelled Section with Container or Stack, and place a FigureCaption first or last inside a Figure. Use AspectRatio or ImageFrame around the media when the composition needs a crop. Supply image alt text that describes the image.

Use Card with `variant="minimal"` for borderless presentation. Compose CardMedia with `variant="flush"` and a custom `aspect`, then use CardTitle, CardMeta and CardBadge for editorial or product metadata. A single destination can use `Card asChild` with an anchor. Keep other interactive controls outside that anchor.

Compose Skeleton `image`, `text`, `rectangle` and `circle` variants into placeholders that match the loaded content. Set the image aspect ratio and text widths to match the real layout. Hide decorative placeholders from assistive technology and put `aria-busy` on the region being loaded.

Use `layout="aligned" density="compact" valueAlign="end"` on KeyValueList for measurements and totals. Apply `emphasis` on the total’s KeyValueItem. Values can wrap and the description-list elements retain their native semantics.

TextLink, Section and Figure render in Server Components. Card retains its existing client boundary for size context and composition. Manual screen reader and physical-device checks remain part of release readiness.
