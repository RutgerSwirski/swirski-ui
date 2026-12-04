import { Checkerboard, Halftone, HeroTitle, HighlightText, Marquee, Separator, Shape, Sticker, SwirskiProvider, swirskiThemePresets } from "@swirski/ui";

export default function GraphicsPage() {
  return (
    <main>
      <SwirskiProvider theme={swirskiThemePresets.pop} colorScheme="dark">
        <SwirskiProvider theme={{ semantic: { accent: "#eeeeee" } }}>
          <div id="nested-graphics" style={{ maxWidth: 380 }}>
            <HeroTitle variant="outline" size="h3">Graphic type wraps cleanly</HeroTitle>
            <p><HighlightText>Text stays readable</HighlightText></p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {(["rectangle", "circle", "starburst", "scalloped", "polygon"] as const).map((shape) => (
                <Sticker key={shape} shape={shape} size="sm">New</Sticker>
              ))}
            </div>
            <Shape type="sparkle" size={60} withShadow />
            <Shape type="sparkle" size={60} label="Edition mark" />
            <div style={{ position: "relative", height: 50 }}>
              <button type="button">Under pattern</button>
              <Halftone className="inset-0" />
              <Checkerboard className="inset-0" />
            </div>
            <Separator variant="stitch" aria-hidden="true" />
            <Separator variant="hazard" tone="yellow" />
            <Marquee>VISIBLE CONSTRUCTION ✳ RECLAIMED TEXTILES ✳</Marquee>
            <Marquee animated={false}>Static text stays readable on narrow screens.</Marquee>
          </div>
        </SwirskiProvider>
      </SwirskiProvider>
      <SwirskiProvider theme={swirskiThemePresets.print}>
        <Sticker tone="red" variant="stamp">Print</Sticker>
      </SwirskiProvider>
    </main>
  );
}
