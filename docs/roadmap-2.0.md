# Swirski UI 2.0 completion roadmap

Swirski UI 2.0 is the final planned development cycle before the project moves into maintenance mode. The target is a polished, lightweight component library for creative, editorial, commercial and small e-commerce sites, content-management interfaces, and the Swirski Studio and swirski.dev applications. Breadth for its own sake is not a goal.

Work proceeds sequentially. Every implementation phase uses a focused pull request based on the latest merged `main`, records complete verification and known limitations, and stops for manual approval. Pull requests are not merged and packages are not published automatically.

## Phase 1: commerce foundations

Finish PR #70 and preserve the existing `Select`, `FilterBar` and `Pagination` contracts while adding the server-compatible `NativeSelect`, `NativeFilterBar`, `LinkPagination` and `NavigationGroup` primitives. Verify native GET submission, history navigation, JavaScript-enabled, disabled and delayed operation, documentation, Storybook, registry installation and package checks. A custom Select hydration handoff remains deferred unless a consumer establishes a concrete need.

## Phase 2: editorial and commercial primitives

Completed in [PR #71](https://github.com/RutgerSwirski/swirski-ui/pull/71), merged on December 1, 2026 at `7cc1384`. Phase 2 added server-compatible `TextLink`, `Section`, `Figure` and `FigureCaption` and extended Card, Skeleton and KeyValueList for Studio editorial and commerce needs. See the [editorial guide](editorial-commerce.md) and [performance measurements](package-performance.md#phase-2-editorial-measurements).

## Phase 3: essential advanced forms

On `feat/advanced-form-components`, implement only Combobox, MultiSelect and NumberInput. Reuse Field, controlled-state, form-validation, floating, portal and overlay infrastructure. Cover native submission and reset, external form ownership, required and disabled behavior, editable-combobox accessibility, IME input, dynamic options, repeated multi-select values and intermediate numeric editing states. Networking and form-library integrations remain application-owned and optional.

## Phase 4: essential interactions

On `feat/essential-interaction-primitives`, implement AlertDialog on the existing Dialog and overlay architecture with safe focus, dismissal and asynchronous-confirmation behavior. Add Collapsible only if it provides meaningful value beyond Accordion or native `details`/`summary`. Command, ToggleGroup, ContextMenu, DataTable, Calendar and DatePicker are excluded from 2.0.

## Phase 5: adoption and release readiness

The final visual-identity additions are integrated into the existing component, typography, theme and homepage documentation. Do not add a separate graphics section or continue expanding this component set. After PR #76, return to adoption and release readiness.

After the implementation PRs merge, use `release/swirski-ui-2.0-readiness` for verification, documentation, consumer adoption and release preparation rather than feature development. Validate an immutable package artifact or published prerelease in Swirski Studio and swirski.dev through separate consumer PRs. Audit accessibility, public exports, dependency and bundle measurements, CSS and tarball sizes, Server Component and browser support, React 18/19 compatibility, test coverage and known limitations.

Check the real npm and trusted-publishing state before choosing the next beta version. Never overwrite a published version, reuse an artifact for different source, publish without explicit maintainer approval, or automatically promote a prerelease to `latest`. Prepare stable 2.0.0 only after sufficient independent and real-world prerelease verification.

## Phase 6: maintenance mode

After the stable release is verified, stop planned catalogue expansion. Maintenance covers confirmed bugs, security, supported React and browser compatibility, justified dependency updates, documentation driven by user problems, and components backed by concrete application requirements. Preserve backwards compatibility and the established engineering standards.

## Shared release requirements

Each phase must preserve accessibility semantics and keyboard behavior, theme presets and nested/provider-free rendering, reduced motion and forced-colour support, focused performance budgets, tree shaking, React 18/19, native entry-point isolation, package validation, registry dependency resolution and intentional API snapshots. New component families require installation and import guidance, a playground, generated props, representative examples, accessibility notes and Storybook stories. Browser verification covers Chromium, Firefox and WebKit; manual assistive-technology gaps must be stated rather than inferred from automation.

## Deferred work

Interactive Theme Studio, Swirski Motion, advanced decorative effects, Command, ToggleGroup, ContextMenu, DataTable, Calendar and DatePicker, broad native expansion, large block collections, a dedicated MCP server, comprehensive internationalisation, NativeSelect-to-Select hydration and speculative package architecture changes are deferred until concrete demand exists.
