# Layout primitives

Stack and Inline share Flex's responsive layout implementation. Stack defaults to a column with a medium gap. Inline defaults to a row with a medium gap, centered alignment, and wrapping. Use Flex when direction itself changes between breakpoints.

Flex spacing accepts `none`, `xs`, `sm`, `md`, `lg`, `xl`, and `2xl` relative to the theme spacing unit, with the same default steps as Grid. A number is a pixel value. CSS lengths and functions such as `clamp()` also work. Responsive objects accept `base`, `sm` (40rem), and `lg` (64rem). Omitted larger values inherit from the preceding breakpoint. Inline styles take precedence. Class names can add ordinary CSS rules or override layout through the usual CSS cascade.

Box supports padding and margin tokens alongside ordinary CSS values for dimensions, background, border, radius, and display. Spacer is hidden from accessibility APIs and operates on the parent's flex axis. AspectRatio uses native CSS. Children fill a separate positioning layer, so their intrinsic size cannot resize the frame. Oversized content is clipped. Give media appropriate alternative text or an accessible name.

The layout primitives and EmptyState can render in Server Components. IconButton follows Button's client boundary and requires an accessible name from `aria-label` or `aria-labelledby`. Its default square uses the Button height token for both dimensions, with a 40px minimum on each axis. Allow room for that square in narrow layouts. When using `asChild`, mark decorative icon content hidden inside the slotted element.

## Project archive

```tsx
import {
  Box, Button, EmptyState, EmptyStateActions, EmptyStateDescription,
  EmptyStateTitle, Flex, IconButton, Inline, Stack,
} from "@swirski/ui";

export function ProjectArchive() {
  return (
    <Box as="section" padding="lg" maxWidth="64rem" margin="0 auto">
      <Stack gap="lg">
        <Flex direction={{ base: "column", sm: "row" }} gap="md" justify="space-between">
          <h1>Projects</h1>
          <Inline gap="sm">
            <Button href="/projects/new">New project</Button>
            <IconButton href="/projects/settings" aria-label="Project settings">⚙</IconButton>
          </Inline>
        </Flex>
        <EmptyState>
          <EmptyStateTitle>No archived projects</EmptyStateTitle>
          <EmptyStateDescription>Projects you archive will appear here.</EmptyStateDescription>
          <EmptyStateActions><Button href="/projects">View active projects</Button></EmptyStateActions>
        </EmptyState>
      </Stack>
    </Box>
  );
}
```

## Release and development sequence

- Beta 1 publication is pinned to the PR #66 merge commit `2ffaad2bfbe9d8d5c1a5f29724a134c169f3d976`.
- Prompt 10: Production-grade Toast with duration, pause, queue, limits, semantic types, promises, actions, updates, and accessible announcements.
- Prompt 11: Combobox, MultiSelect, and NumberInput built on the shared Field and interaction architecture.
- Prompt 12: Command, AlertDialog, ToggleGroup, and Collapsible.
- Beta 2: Prepare after PR #67 and the component expansion have been reviewed, merged, and tested.
- Prompt 13: Swirski Theme Studio with live previews and exportable themes.
- Prompt 14: Swirski Motion with lightweight, accessible animation primitives.
