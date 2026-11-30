import {
  FilterBar, ImageGallery, KeyValueItem, KeyValueList, MediaUploadField,
  SwirskiProvider, TagPicker, ViewportVideo, swirskiThemePresets,
  Box, EmptyState, EmptyStateTitle, Flex, IconButton, Inline, Spacer, AspectRatio, Stack,
  Button, ToastProvider, ToastViewport, useToastActions,
} from "@swirski/ui";

const sampleImage = (width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="navy"/></svg>`)}`;

export function StudioComponentsProbe() {
  const params = new URLSearchParams(location.search);
  const preset = params.get("studio");
  const theme = preset === "minimal" || preset === "industrial"
    ? swirskiThemePresets[preset] : swirskiThemePresets.classic;

  return (<>
    <Flex data-provider-free-layout="" gap="md"><span>Default layout</span></Flex>
    <SwirskiProvider theme={theme} colorScheme={params.get("scheme") === "dark" ? "dark" : "light"}>
      <ToastProvider duration={0}>
      <main className="grid max-w-lg gap-4 bg-[var(--sw-color-paper)] p-4 text-[color:var(--sw-color-ink)]">
        <h1>Studio component fixture</h1>
        <form>
          <MediaUploadField label="Project photos" hint="PNG only" accept="image/png" />
          <TagPicker label="Materials" name="materials" defaultValue={["Denim"]} suggestions={["Linen"]} />
          <button type="reset">Reset form</button>
        </form>
        <FilterBar search={<input aria-label="Filter projects" />} defaultExpanded>
          <select aria-label="Status"><option>All projects</option></select>
        </FilterBar>
        <KeyValueList layout="aligned" tone="muted" size="sm">
          <KeyValueItem label="Format" value="Print" />
        </KeyValueList>
        <ImageGallery items={["Front", "Side"]} zoom renderImage={({ item }) => (
          <span className="block bg-[var(--sw-color-yellow)] p-4 text-[color:var(--sw-color-on-yellow)]">{item}</span>
        )} />
        <div style={{ height: "100vh" }} />
        <ViewportVideo src="/studio-media.wav" rootMargin="0px" aria-label="Project video" loop className="h-40 w-full bg-black" />
        <Box data-layout-probe="" padding="md">
          <Stack gap="md">
            <Flex data-responsive-layout="" direction={{ base: "column", sm: "row" }} gap="sm"
              align={{ base: "start", sm: "center" }} justify={{ base: "center", lg: "space-between" }}
              wrap={{ sm: true }} rowGap={{ base: 7, lg: 11 }} columnGap={{ sm: 13 }}>
              <Inline data-isolated-layout=""><span>Projects</span><IconButton aria-label="Project settings">⚙</IconButton></Inline>
              <Spacer /><AspectRatio ratio="16 / 9">Preview</AspectRatio>
            </Flex>
            <EmptyState><EmptyStateTitle>No archived projects</EmptyStateTitle></EmptyState>
            <SwirskiProvider theme={{ primitive: { spacingUnit: "5px" } }}>
              <Stack data-nested-layout="" gap="md"><span>Custom spacing</span></Stack>
            </SwirskiProvider>
            <Inline data-icon-sizes="preset">
              {(["sm", "md", "lg"] as const).map((size) => <IconButton key={size} size={size} aria-label={`Preset ${size}`}>★</IconButton>)}
            </Inline>
            <SwirskiProvider theme={{ components: { button: { heightSm: "30px", heightMd: "53px", heightLg: "79px" } } }}>
              <Inline data-icon-sizes="custom" style={{ width: 30 }}>
                {(["sm", "md", "lg"] as const).map((size) => <IconButton key={size} size={size} aria-label={`Custom ${size}`}>★</IconButton>)}
              </Inline>
            </SwirskiProvider>
            <AspectRatio data-ratio-probe="portrait" ratio={4 / 3} style={{ width: 200 }}><img src={sampleImage(400, 900)} width="400" height="900" alt="Portrait sample" /></AspectRatio>
            <AspectRatio data-ratio-probe="landscape" ratio={4 / 3} style={{ width: 200 }}><img src={sampleImage(900, 400)} width="900" height="400" alt="Landscape sample" /></AspectRatio>
            <AspectRatio data-ratio-probe="video" ratio={4 / 3} style={{ width: 200 }}><video width="900" height="700" aria-label="Video sample" /></AspectRatio>
            <AspectRatio data-ratio-probe="iframe" ratio={4 / 3} style={{ width: 200 }}><iframe width="900" height="700" title="Embed sample" srcDoc="<p>Embedded</p>" /></AspectRatio>
            <AspectRatio data-ratio-probe="content" ratio={4 / 3} style={{ width: 200 }}><div style={{ height: 900 }}>Tall content</div></AspectRatio>
          </Stack>
        </Box>
        <div style={{ height: "110vh" }} />
        <NotificationProbe />
      </main>
      <ToastViewport position="top-center" />
      </ToastProvider>
    </SwirskiProvider>
  </>);
}
function NotificationProbe() {
  const toast = useToastActions();
  return <Button onClick={() => toast.success({
    title: "Project archived",
    action: { label: "Undo archive", onClick: () => toast.info("Project restored") },
  })}>Archive project</Button>;
}
