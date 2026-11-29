# Swirski UI 2.0 migration guide

This guide collects migration work for the changes leading up to 2.0.

## Stylesheets

- Import `@swirski/ui/styles.css` once. Add `@swirski/ui/reset.css` and `@swirski/ui/fonts.css` if your application depended on the global reset or bundled fonts.
- Compile application-owned Tailwind utilities in the app. The package's generated utilities are scoped to component surfaces and descendants. Use `data-swirski-unscoped` around embedded consumer content that should opt out of package utilities.
- Keep the npm and copied registry stylesheet browser requirements in mind. The npm build uses expanded selector guards. Registry source uses native CSS scope. [Installation and browser support](../README.md#install-as-a-component-library)

## Themes and component props

- Continue using Classic by default. Semantic theme tokens can be introduced gradually. Existing flat tokens and `cssVariables` configurations are supported. [Theme guide](theming.md)
- Use `size` for dimensions, `variant` for visual treatment and `tone` for colours. Omit deprecated metadata-only props in new code. Move custom styling to the supported dimension prop, app styles, `className` or `style`. [Component contracts](component-api-contracts.md)
- Use one controlled or uncontrolled mode per instance. Pair `open` with `onOpenChange` for controlled Accordion. Use `defaultOpen` for initially open native disclosure. Use native names for browser-managed exclusive groups.
- Read disabled or busy state from the Swirski control. When composing with `asChild`, forward DOM props and refs. Handle rejected clipboard copies and keep storage codecs consistent across consumers of a key. [Hook contracts](hooks-and-state-audit.md#hook-contracts-and-fixes)

## Package and runtime

- Keep named root imports for web and `@swirski/ui/native` for React Native. Next.js Server Components can use static leaves and pure theme helpers. Use Client Components for event handlers, client hooks, and function refs. [Package performance audit](package-performance.md)
- Install matching React and React DOM versions. Prefer current maintained framework versions within their supported React range. [React compatibility](../README.md#react-compatibility)
- Test the app with both motion preferences. Keep the bundled font notices when redistributing native assets. [React Native setup](../packages/ui/README.native.md)

## Styles before and after

An existing app may have imported the old bundled stylesheet and relied on its reset and fonts:

```tsx
import "@swirski/ui/styles.css";
```

Keep the component stylesheet and add only the global styles the app needs:

```tsx
import "@swirski/ui/reset.css"; // Optional Tailwind Preflight
import "@swirski/ui/fonts.css"; // Optional Inter, Anton and Bangers
import "@swirski/ui/styles.css";
import "./app.css";
```

For Tailwind v3, disable its unlayered Preflight when it conflicts with Swirski borders. Tailwind v4's layered Preflight can coexist. When embedding third-party content inside a styled surface, wrap that content in a `data-swirski-unscoped` element to opt out of scoped utilities and reset. Normal inheritance and theme tokens still apply. For modals in an open Shadow DOM root, mount the provider and load the stylesheet inside that root.

## Theme and component changes

Flat theme settings remain valid. Semantic aliases let the same role drive several controls. A nested provider inherits parent settings and overrides the values it supplies, including styles for its portalled menus and dialogs.

```tsx
// Existing flat theme
<SwirskiProvider theme={{ colorBlue: "#254d80" }}>{children}</SwirskiProvider>

// Semantic override within a preset
<SwirskiProvider theme={swirskiThemePresets.minimal}>
  <SwirskiProvider theme={{ semantic: { primary: "#254d80" } }}>
    {children}
  </SwirskiProvider>
</SwirskiProvider>
```

Use `variant` for treatment and `tone` for colour. `<Button variant="blue" />` remains a compatibility alias. Prefer `<Button variant="solid" tone="blue" />` in new code.

## Controlled state and clipboard

Replace initial-only `open` usage with `defaultOpen`. For controlled state, accept or reject changes through the owner.

```tsx
// Initial state expressed through a live prop
<AccordionItem open>Details</AccordionItem>

// Browser-managed initial state
<AccordionItem defaultOpen>Details</AccordionItem>

// Controlled state
<AccordionItem open={open} onOpenChange={setOpen}>Details</AccordionItem>
```

Handle copy errors where the hook is invoked. A browser API failure rejects the promise and the hook exposes the error for rendering.

```tsx
const clipboard = useClipboard();
return (
  <Button onClick={() => { void clipboard.copy(text).catch(() => {}); }}>
    {clipboard.error ? "Copy failed" : clipboard.copied ? "Copied" : "Copy text"}
  </Button>
);
```

## Forms before and after

An existing accessible form can keep explicit `id`, `htmlFor` and ARIA links. A shared `Field` can manage these associations when a form uses Swirski field parts.

```tsx
// Explicit HTML associations
<label htmlFor="email">Email</label>
<input id="email" name="email" aria-describedby="email-hint" />
<p id="email-hint">Use your work address.</p>

// Shared associations with native form names
<Field required>
  <FieldLabel>Email</FieldLabel>
  <Input name="email" type="email" />
  <FieldHint>Use your work address.</FieldHint>
</Field>
```

Keep control `name` values for native form submissions. Use `FieldError` for contextual errors and follow the [forms guide](forms.md) for Select, React Hook Form and Zod.

## Server Components and React Native

Use static leaves and theme factories in Server Components. Put a Button with an event handler in a Client Component, then import that client boundary into the route. A theme made on the server can be passed as serializable data to `SwirskiProvider`. Use the tested Next.js and React pairs listed in the [React compatibility notes](../README.md#react-compatibility).

React Native apps can keep existing imports and font setup. Wrap the subtree to opt into a preset or scheme:

```tsx
import {
  NativeSwirskiProvider,
  NativeButton,
  swirskiNativeThemePresets,
} from "@swirski/ui/native";

<NativeSwirskiProvider colorScheme="dark" theme={swirskiNativeThemePresets.industrial}>
  <NativeButton>Save</NativeButton>
</NativeSwirskiProvider>
```

Use `configureSwirskiNativeFonts` when your app registers custom font families. Include the font licence notices when redistributing bundled fonts. [Native setup](../packages/ui/README.native.md)

## Browser requirements

The npm CSS uses the Tailwind v4 baseline of Chrome 111+, Firefox 128+ and Safari 16.4+. Copied registry CSS uses native `@scope`. In particular, use Safari 26.4 or a browser with equivalent scope support to avoid gaps in scoped form controls. See the tested browser ranges and earlier Safari support details in the [installation guide](../README.md#install-as-a-component-library).
