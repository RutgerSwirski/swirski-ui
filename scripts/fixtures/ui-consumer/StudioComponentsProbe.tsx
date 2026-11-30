import {
  FilterBar, ImageGallery, KeyValueItem, KeyValueList, MediaUploadField,
  SwirskiProvider, TagPicker, ViewportVideo, swirskiThemePresets,
  Box, EmptyState, EmptyStateTitle, Flex, IconButton, Inline, Spacer, AspectRatio, Stack,
} from "@swirski/ui";

export function StudioComponentsProbe() {
  const params = new URLSearchParams(location.search);
  const preset = params.get("studio");
  const theme = preset === "minimal" || preset === "industrial"
    ? swirskiThemePresets[preset] : swirskiThemePresets.classic;

  return (<>
    <Flex data-provider-free-layout="" gap="md"><span>Default layout</span></Flex>
    <SwirskiProvider theme={theme} colorScheme={params.get("scheme") === "dark" ? "dark" : "light"}>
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
            <Flex data-responsive-layout="" direction={{ base: "column", sm: "row" }} gap={{ base: "sm", sm: "lg" }}>
              <Inline><span>Projects</span><IconButton aria-label="Project settings">⚙</IconButton></Inline>
              <Spacer /><AspectRatio ratio="16 / 9">Preview</AspectRatio>
            </Flex>
            <EmptyState><EmptyStateTitle>No archived projects</EmptyStateTitle></EmptyState>
            <SwirskiProvider theme={{ primitive: { spacingUnit: "5px" } }}>
              <Stack data-nested-layout="" gap="md"><span>Custom spacing</span></Stack>
            </SwirskiProvider>
          </Stack>
        </Box>
        <div style={{ height: "110vh" }} />
      </main>
    </SwirskiProvider>
  </>);
}
