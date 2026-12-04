import { Checkerboard, Halftone, HeroTitle, HighlightText, Marquee, Separator, Shape, Sticker, SwirskiProvider, swirskiThemePresets } from "@swirski/ui";

const presets = ["classic", "minimal", "industrial", "pop", "print"] as const;
const schemes = ["light", "dark"] as const;
const stickerTones = ["blue", "yellow", "red", "white", "black"] as const;
const stickerVariants = ["solid", "outline", "stamp"] as const;
const titleVariants = ["outline", "offset", "highlight", "inverse", "underline"] as const;
const separatorVariants = ["solid", "dashed", "double", "zigzag", "hazard", "stitch"] as const;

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
      <section data-provider-free>
        <div style={{ position: "relative", height: 48, background: "var(--sw-color-surface)", color: "var(--sw-color-ink)" }}>
          <Checkerboard className="inset-0" />
          <Halftone className="inset-0" density="uniform" />
        </div>
        <Shape type="diamond" />
        <Marquee animated={false}>Provider-free rendering</Marquee>
      </section>
      {presets.flatMap((preset) => schemes.map((scheme) => (
        <SwirskiProvider
          key={`${preset}-${scheme}`}
          theme={swirskiThemePresets[preset]}
          colorScheme={scheme}
        >
          <section
            data-graphics-theme={preset}
            data-graphics-scheme={scheme}
            style={{ background: "var(--sw-color-paper)", color: "var(--sw-color-ink)", padding: 16 }}
          >
            <div data-title-treatments style={{ display: "grid", gap: 8 }}>
              {titleVariants.map((variant) => (
                <HeroTitle key={variant} order={2} size="h4" variant={variant}>
                  Readable graphic type
                </HeroTitle>
              ))}
            </div>
            <div data-sticker-treatments style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {stickerVariants.flatMap((variant) => stickerTones.map((tone) => (
                <Sticker key={`${variant}-${tone}`} shape="polygon" size="sm" tone={tone} variant={variant}>
                  Longer label
                </Sticker>
              )))}
            </div>
            <div data-patterns style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div style={{ position: "relative", height: 64, background: "var(--sw-color-surface)", color: "var(--sw-color-ink)" }}>
                <Checkerboard className="inset-0" opacity={0.2} />
              </div>
              <div style={{ position: "relative", height: 64, background: "var(--sw-color-yellow)", color: "var(--sw-color-on-yellow)" }}>
                <Halftone className="inset-0" opacity={0.35} />
              </div>
            </div>
            <div data-shapes style={{ display: "flex", gap: 12 }}>
              <Shape type="star" tone="blue" withShadow />
              <Shape type="circle" tone="yellow" withShadow />
              <Shape type="arrow" tone="red" withShadow />
            </div>
            <div data-separators style={{ display: "grid", gap: 8 }}>
              {separatorVariants.map((variant) => <Separator key={variant} variant={variant} tone="blue" />)}
              <div style={{ display: "flex", height: 48, gap: 8 }}>
                {separatorVariants.map((variant) => <Separator key={variant} orientation="vertical" variant={variant} tone="red" />)}
              </div>
            </div>
            <Marquee>Short message ✳</Marquee>
            <Marquee tone="blue">React ✳ TypeScript ✳ Open source ✳ Server rendered ✳ Themeable ✳</Marquee>
          </section>
        </SwirskiProvider>
      )))}
    </main>
  );
}
