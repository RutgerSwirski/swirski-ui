import Link from "next/link";
import { Card, Figure, FigureCaption, KeyValueItem, KeyValueList, Section, Skeleton, SwirskiProvider, TextLink, createSwirskiTheme, swirskiThemePresets } from "@swirski/ui";

export default function EditorialPage() {
  return <main data-swirski-root="">
    <TextLink href="#destination" renderLink={(props) => <Link {...props} />}>Framework link</TextLink>
    <TextLink href="#destination" underline="hover" tone="blue">Hover link</TextLink>
    <TextLink href="#destination" underline="none" variant="standalone">Standalone link</TextLink>
    {(["elevated", "flat", "outline", "minimal"] as const).map((variant) =>
      <Card key={variant} variant={variant} data-card={variant}>{variant}</Card>)}
    <Card asChild variant="minimal"><a href="#destination">Linked card</a></Card>
    <Figure>
      <Skeleton data-skeleton="circle" variant="circle" />
      <Skeleton data-skeleton="image" variant="image" style={{ width: 120 }} />
      <Skeleton data-skeleton="text" variant="text" size="sm" style={{ width: 90 }} />
      <FigureCaption>Material study</FigureCaption>
    </Figure>
    <Section id="destination" as="article">Destination</Section>
    {Object.entries({ ...swirskiThemePresets, custom: createSwirskiTheme({ primitive: { spacingUnit: "5px" } }) }).map(([name, theme]) =>
      <SwirskiProvider key={name} theme={theme}>
        <Section data-editorial-theme={name}>
          <div style={{ backgroundColor: "var(--sw-color-surface)" }}>
            <TextLink href="#destination" tone="blue">{name} link</TextLink>
          </div>
        </Section>
      </SwirskiProvider>)}
    <div style={{ width: 144 }} data-swirski-variant="aligned">
      <KeyValueList layout="aligned" density="compact" valueAlign="end" data-summary="compact">
        <KeyValueItem label="Extraordinarilylonglabel" value="Extraordinarilylongvalue" />
      </KeyValueList>
      <KeyValueList data-summary="default">
        <KeyValueItem label="Material" value="Denim" />
      </KeyValueList>
    </div>
  </main>;
}
