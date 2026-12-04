import Image from "next/image";
import {
  Button,
  Card,
  CardContent,
  CardTitle,
  Checkerboard,
  Figure,
  FigureCaption,
  Halftone,
  HeroTitle,
  HighlightText,
  ImageFrame,
  Marquee,
  SectionLabel,
  Separator,
  Shape,
  Sticker,
  SwirskiProvider,
  Text,
  Title,
  swirskiThemePresets,
} from "@swirski/ui";

const TextileStudy = ({ detail = false }: { detail?: boolean }) => (
  <div
    className={`relative overflow-hidden bg-[#EFE3C8] ${detail ? "aspect-square" : "aspect-[5/4]"}`}
  >
    <Image
      src="/graphics-textile-study.webp"
      fill
      sizes="(max-width: 760px) 90vw, 560px"
      alt={
        detail
          ? "Detail of contrasting seams and appliqué on the patchwork jacket"
          : "Patchwork chore jacket with indigo denim, vermilion and mustard appliqué"
      }
      className={`object-cover ${detail ? "scale-[1.65] object-[60%_65%]" : "object-center"}`}
    />
  </div>
);

export default function GraphicsShowcasePage() {
  return (
    <main className="overflow-hidden bg-[var(--sw-color-paper)] text-[var(--sw-color-ink)]">
      <Marquee tone="ink" speed={46}>
        Swirski graphics ✳ built visibly ✳ printed loudly ✳ composed freely ✳
      </Marquee>

      <section className="relative mx-auto grid min-h-[78vh] max-w-[112rem] gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1.25fr_.75fr] lg:items-center lg:px-14 lg:py-20">
        <Checkerboard
          className="-left-20 top-0 h-72 w-72 rotate-12"
          size={30}
          opacity={0.12}
        />
        <Halftone
          className="bottom-0 right-0 h-[55%] w-[55%]"
          color="var(--sw-color-red)"
          opacity={0.2}
        />
        <div className="relative z-10">
          <Text as="p" variant="caption" weight="black">
            Graphic-first React UI
          </Text>
          <HeroTitle
            variant="offset"
            className="mt-6 max-w-5xl text-wrap-balance"
          >
            Made differently. Built to be seen.
          </HeroTitle>
          <Text size="xl" weight="bold" className="mt-8 max-w-2xl">
            A component library for{" "}
            <HighlightText tone="yellow">creative people</HighlightText> who
            want interfaces with print, rhythm and a visible hand.
          </Text>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#graphic-themes">Explore the themes</Button>
            <Button href="/components" variant="outline">
              View components
            </Button>
          </div>
        </div>
        <Figure className="relative mx-auto w-full max-w-xl lg:rotate-2">
          <ImageFrame tone="white">
            <TextileStudy />
          </ImageFrame>
          <span
            aria-hidden="true"
            className="absolute -top-3 left-[40%] h-7 w-28 -rotate-6 border-y border-black/40 bg-[#efe3c8]/85"
          />
          <Sticker
            className="absolute -left-4 top-5 sm:-left-12"
            shape="starburst"
            rotation={-10}
          >
            New forms!
          </Sticker>
          <Sticker
            className="absolute -bottom-5 right-1"
            shape="polygon"
            tone="red"
            variant="stamp"
            rotation={5}
            withShadow={false}
          >
            No templates
          </Sticker>
          <FigureCaption>
            Material study 04 — layered scraps, visible seams, hard decisions.
          </FigureCaption>
        </Figure>
      </section>

      <Separator variant="hazard" size="lg" tone="yellow" decorative />

      <section className="mx-auto max-w-[112rem] px-4 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="relative border-[length:var(--sw-border-width)] border-[var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-blue)] p-6 text-[var(--sw-color-on-blue)] shadow-[var(--sw-shadow-lg)] lg:col-span-7 lg:p-12">
            <Halftone
              className="inset-0"
              color="white"
              density="uniform"
              opacity={0.13}
              spacing={14}
              dotSize={3}
            />
            <Shape
              type="sparkle"
              tone="yellow"
              size={90}
              rotation={12}
              className="absolute right-5 top-5"
            />
            <SectionLabel size="sm" tone="red" role="presentation">
              Product announcement
            </SectionLabel>
            <Title
              order={2}
              size="display"
              variant="outline"
              tone="inverted"
              className="relative mt-8"
            >
              One system. More voice.
            </Title>
            <Text
              size="lg"
              tone="inverted"
              weight="bold"
              className="relative mt-8 max-w-xl"
            >
              Shape-aware stickers, screen-print patterns and expressive type —
              shipped as small, composable primitives.
            </Text>
          </div>
          <Card
            className="lg:col-span-5 lg:translate-y-14"
            tone="yellow"
            interactive={false}
          >
            <CardContent size="lg">
              <Sticker shape="circle" tone="blue" rotation={8}>
                One of one
              </Sticker>
              <CardTitle size="lg">Graphic, not gimmicky</CardTitle>
              <Text weight="bold">
                Every treatment inherits semantic theme tokens, remains readable
                in forced colours and works without an illustration dependency.
              </Text>
              <Separator className="my-6" variant="stitch" decorative />
              <Text size="sm" weight="black">
                Server compatible · Reduced motion · React 18/19
              </Text>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="relative bg-[var(--sw-color-ink)] px-4 py-16 text-[var(--sw-color-paper)] sm:px-8 lg:py-24">
        <Checkerboard
          className="inset-0"
          color="var(--sw-color-paper)"
          size={36}
          opacity={0.06}
        />
        <div className="relative mx-auto grid max-w-[112rem] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <SectionLabel size="sm" tone="blue" role="presentation">
              Editorial composition
            </SectionLabel>
            <Title
              order={2}
              size="h1"
              tone="inverted"
              variant="underline"
              className="mt-6"
            >
              Cut. Place. Reconsider.
            </Title>
            <Text size="lg" tone="inverted" className="mt-7 max-w-lg">
              The page becomes a working surface: captions, labels and geometry
              explain the construction instead of decorating it away.
            </Text>
          </div>
          <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-stretch gap-4">
            <Figure className="-rotate-3">
              <ImageFrame tone="white">
                <TextileStudy detail />
              </ImageFrame>
              <FigureCaption className="text-[var(--sw-color-paper)]">
                Material study / seam detail
              </FigureCaption>
            </Figure>
            <div className="relative flex min-h-32 items-center justify-center border-4 border-[var(--sw-color-paper)] bg-[var(--sw-color-red)] p-4">
              <Shape type="asterisk" tone="yellow" size="70%" withShadow />
              <Sticker
                size="sm"
                className="absolute -bottom-5 -left-4"
                shape="scalloped"
                tone="white"
                rotation={7}
              >
                Keep the marks
              </Sticker>
            </div>
          </div>
        </div>
      </section>

      <section
        id="graphic-themes"
        className="mx-auto max-w-[112rem] px-4 py-16 sm:px-8 lg:px-14 lg:py-24"
      >
        <Title order={2} size="h1">
          Three voices, one system.
        </Title>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {(["classic", "pop", "print"] as const).map((preset) => (
            <SwirskiProvider
              key={preset}
              theme={swirskiThemePresets[preset]}
              className="h-full border-4 border-[var(--sw-color-border,var(--sw-color-ink))] p-6 shadow-[var(--sw-shadow-md)]"
            >
              <Text size="sm" weight="black" className="uppercase">
                {preset} theme
              </Text>
              <Title
                order={3}
                className="mt-5"
                variant={
                  preset === "pop"
                    ? "offset"
                    : preset === "print"
                      ? "underline"
                      : "default"
                }
              >
                Same components. Distinct voice.
              </Title>
              <Text className="mt-5">
                Semantic foregrounds, focus colours, statuses and shadows travel
                together.
              </Text>
              <div className="mt-6 flex items-center gap-3">
                <Sticker size="sm" tone="red">
                  Limited
                </Sticker>
                <Shape type="lightning" size={54} tone="blue" />
              </div>
            </SwirskiProvider>
          ))}
        </div>
      </section>

      <Separator variant="zigzag" size="lg" decorative />
      <Marquee tone="yellow" direction="right" speed={34}>
        Compose the poster ✳ keep the structure ✳ ship the page ✳
      </Marquee>
    </main>
  );
}
