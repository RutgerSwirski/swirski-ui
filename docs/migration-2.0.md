# Swirski UI 2.0 migration guide

This guide collects migration work for the changes leading up to 2.0.

## Stylesheets

- Import `@swirski/ui/styles.css` once. Add `@swirski/ui/reset.css` and `@swirski/ui/fonts.css` if your application depended on the global reset or bundled fonts.
- Compile application-owned Tailwind utilities in the app. The package's generated utilities are scoped to component surfaces and descendants. Use `data-swirski-unscoped` around embedded consumer content that should opt out of package utilities.
- Keep the npm and copied registry stylesheet browser requirements in mind. The npm build uses expanded selector guards. Registry source uses native CSS scope. [Installation and browser support](../README.md#install-as-a-component-library)

## Themes and component props

- Continue using Classic by default. Semantic theme tokens can be introduced gradually. Existing flat tokens and `cssVariables` configurations are supported. [Theme guide](theming.md)
- Use `size` for dimensions, `variant` for visual treatment and `tone` for colours. Omit deprecated metadata-only props in new code. Move custom styling to the supported dimension prop, app styles, `className` or `style`. [Component contracts](component-api-contracts.md)
- Use one controlled or uncontrolled mode per instance. Controlled Accordion uses `open` paired with `onOpenChange`; use `defaultOpen` for initial-open native disclosure. Use native names for browser-managed exclusive groups.
- Read disabled or busy state from the Swirski control. When composing with `asChild`, forward DOM props and refs. Handle rejected clipboard copies and keep storage codecs consistent across consumers of a key. [Hook contracts](hooks-and-state-audit.md#hook-contracts-and-fixes)

## Package and runtime

- Keep named root imports for web and `@swirski/ui/native` for React Native. Next.js Server Components can use static leaves and pure theme helpers. Use Client Components for event handlers, client hooks, and function refs. [Package performance audit](package-performance.md)
- Install matching React and React DOM versions. Prefer current maintained framework versions within their supported React range. [React compatibility](../README.md#react-compatibility)
- Test the app with both motion preferences. Keep the bundled font notices when redistributing native assets. [React Native setup](../packages/ui/README.native.md)
