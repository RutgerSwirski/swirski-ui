# Swirski UI 2.0 Beta 1

`@swirski/ui@2.0.0-beta.1` is the first public beta of the improved Swirski UI architecture. It brings the accessibility, state, theming and distribution audits together before the next round of component work. Install using one of these commands once the beta is published.

```sh
npm install @swirski/ui@beta
npm install @swirski/ui@2.0.0-beta.1
```

An untagged install still resolves the current stable release, `1.3.0`. Review the [migration guide](migration-2.0.md) before changing a production application.

## New capabilities

- React 18 and 19, including packed Vite server rendering and hydration, StrictMode, and production Next.js App Router fixtures. `Loader`, `Progress`, `Separator`, `Skeleton` and pure theme helpers have verified Server Component paths.
- Isolated web styles for plain React and Tailwind consumers. Reset and bundled fonts are optional. Theme configuration layers primitive, semantic and component tokens and provides Classic, Minimal and Industrial presets. Nested providers inherit themes, including their portalled overlays. React Native has a matching theme provider and preset family.
- Shared `Field` associates labels, descriptions and errors across compatible controls. The form suite covers browser submission, validation and reset, plus React Hook Form and Zod interoperability. Component contracts align size, variant, tone, controlled values and polymorphic TypeScript refs.

## Interaction and reliability fixes

- Dialog, Drawer and other layers share dismissal and sequencing. Nested modals and portals keep focus contained, restore focus after dismissal, and release scroll locks and inert background state. Verified Dialog and Drawer also work with a provider inside an open Shadow DOM root.
- Select exposes combobox semantics and accessible form state. Tabs and menus improve keyboard navigation, Tooltip handles hover and Escape, and reduced-motion preferences suppress decorative movement while preserving interaction feedback.
- Controlled functional updates use the latest committed owner value. Uncontrolled updates compose in a batch. Storage synchronises across hook instances and tabs. Media queries share subscriptions, clipboard timers clean up, and native press controls share a reduced-motion listener and resolved theme data.

## Measured package improvements

In the packed package audit, the Button-only Vite fixture went from **106.53 kB to 70.37 kB gzip** total. The subsequent reliability and Shadow DOM updates measured **70.49 kB**. Those totals include React. The verified static Next.js route adds **zero client JavaScript** above its framework-only control. Scoped styling remains a shared cost per route. CI checks bundle sizes, the npm tarball, public exports, declarations and asset notices. [Package performance audit](package-performance.md) · [Hooks and state audit](hooks-and-state-audit.md)

## Migration requirements

Keep named imports from `@swirski/ui`, import `styles.css` once, and opt into `reset.css` or `fonts.css` when the application relies on them. Replace deprecated styling props in new code, use `default*` props for uncontrolled initial state, and handle rejected clipboard writes. Keep interactive handlers in Client Components. Follow the [examples and compatibility notes](migration-2.0.md).

## Known beta limitations

- Physical iOS and Android still need validation, especially native font scaling, accessibility services, spring cancellation while pressed and font registration. React Native covers a smaller set of components than web.
- Manual screen-reader testing remains necessary for complex overlays and forms. Closed shadow roots, projected slots and additional shadow-root layouts within a modal are outside the verified contract.
- Advanced component coverage and component-specific theme tokens are limited. The npm stylesheet uses the Tailwind v4 browser baseline. Copied registry CSS requires native CSS `@scope`. [Browser support](../README.md#install-as-a-component-library)

Report reproducible issues with the beta version, browser or platform and a minimal example. [GitHub issues](https://github.com/RutgerSwirski/swirski-ui/issues)
