# Package performance audit

## Phase 4 AlertDialog measurements

The packed AlertDialog fixture added 8,974 gzip bytes in Vite and 20,395
in Next.js, including Dialog, Button and their overlay dependencies. The
fixture limits are 9,400 and 21,000 bytes. Both bundlers verify AlertDialog
is absent from unrelated focused routes, including the existing Dialog fixture.

The complete namespace added 58,776 gzip bytes in Vite and 59,289 in
Next.js. The corresponding ceilings are 59,250 and 59,800 to cover the
new confirmation components and shared focus behavior. Packed CSS is
12,359 gzip and 9,933 Brotli bytes. Existing focused, CSS and zero-client
JavaScript limits continue to apply.

## Phase 3 advanced form measurements

The final packed advanced-form fixture added 16,556 gzip bytes in Vite and
22,719 in Next.js. The fixture includes Combobox, MultiSelect, NumberInput
and their shared Field, floating-positioning, portal and overlay code.
The fixture limits are 17,000 and 23,200 bytes. Focused imports are checked
for absence of the selection-popup and number-stepper implementations in
both builds. Next.js measures advanced forms in a separate build so shared
Turbopack chunks do not affect unrelated routes.

The Phase 3 benchmark measured 57,767 complete-namespace incremental gzip
bytes in Vite and 58,346 in Next.js. The complete-library limits are
58,200 and 58,800 bytes, reflecting additive form functionality. Packed CSS
measured 12,359 gzip and 9,933 Brotli bytes and stays within the existing
12,550 and 10,150 limits. Existing focused and static limits stay in force.

## Phase 2 editorial measurements

The packed editorial build measured 12,268 gzip bytes and 9,840 Brotli
bytes for component CSS. The added rules cover Section’s responsive theme
spacing, Skeleton shapes, scoped KeyValueList styling and link treatments.
Card and Skeleton now select mutually exclusive background and radius
styles. The component CSS ceilings are 12,550 gzip and 10,150 Brotli bytes,
leaving 282 and 310 bytes of headroom respectively.

The complete namespace added 54,983 gzip bytes in Vite and 55,563 in
Next.js. The Vite ceiling remains 55,500 bytes. The Next.js ceiling is
56,000 bytes, leaving 437 bytes of headroom. The isolated editorial
fixture added 1,497 gzip bytes in Vite and zero client JavaScript in
Next.js. Existing focused limits and static checks still apply.

The measurements below are historical.

The baseline is `f2acecc`, the merge of PR #63. The fixtures use an npm tarball
installed in temporary applications outside the workspace. They build against
Node 22.23.1, React and React DOM 19.3.1, Vite 8.4.0, and Next.js 16.4.6. The React
18 compatibility fixture uses Next.js 14.2.35.

```sh
node scripts/measure-ui-package.mjs --next --check > performance.json
node scripts/measure-ui-package.mjs --skip-build --metro --check > native-performance.json
```

Use `--package-dir=/path/to/other/checkout/packages/ui` to pack a previously built
checkout. Add `--legacy-theme` when measuring the baseline with Next.js. The
baseline App Router fixture passes a plain theme object, because calling
`createSwirskiTheme()` on the server reproduced a build failure.

Transfer estimates sum the raw, gzip level 9 and Brotli quality 11 sizes of
individual files. They exclude source maps and hosting-specific compression.
The incremental sizes subtract the unchanged React or framework fixture of the
same build. Build times are elapsed times from one local run and depend on
machine load and caches.

## Production browser bundles

Sizes are in decimal kB as **raw / gzip / Brotli**. The final column shows
Swirski's gzip overhead above the React-only control, before and after.

| Vite scenario | Baseline JS | Optimised JS | Library gzip overhead |
| --- | --- | --- | --- |
| React-only | 219.04 / 67.61 / 58.26 | 219.04 / 67.61 / 58.26 | 0.00 → 0.00 |
| Button | 391.25 / 106.53 / 90.39 | 226.82 / 70.37 / 60.70 | 38.91 → 2.75 |
| Button, Card, Input | 391.31 / 106.55 / 90.38 | 231.47 / 71.36 / 61.50 | 38.93 → 3.75 |
| Dialog, Select, DropdownMenu | 391.91 / 106.68 / 90.54 | 273.80 / 84.22 / 72.80 | 39.07 → 16.60 |
| Progress, Separator, Skeleton | 391.29 / 106.54 / 90.37 | 221.71 / 68.64 / 59.14 | 38.93 → 1.02 |
| Provider and custom theme | 395.23 / 107.79 / 91.42 | 232.14 / 72.11 / 62.21 | 40.18 → 4.50 |
| Complete namespace | 404.87 / 110.97 / 94.05 | 403.59 / 110.67 / 93.96 | 43.35 → 43.05 |

Vite leaves the React-only fixture without CSS. All Swirski scenarios emit
**183.39 / 10.48 / 8.62 kB** CSS in both builds. The Next.js
routes using Swirski emit **183.40 / 10.44 / 8.57 kB** CSS.

| Next.js route | Baseline client JS | Optimised client JS | Library gzip overhead |
| --- | --- | --- | --- |
| React-only | 569.66 / 174.22 / 150.26 | 569.66 / 174.22 / 150.26 | 0.00 → 0.00 |
| Button | 754.79 / 218.25 / 186.58 | 598.57 / 182.48 / 157.56 | 44.03 → 8.26 |
| Button, Card, Input | 754.79 / 218.25 / 186.58 | 598.57 / 182.48 / 157.56 | 44.03 → 8.26 |
| Dialog, Select, DropdownMenu | 754.79 / 218.25 / 186.58 | 756.20 / 218.83 / 188.05 | 44.03 → 44.61 |
| Progress, Separator, Skeleton | 754.79 / 218.25 / 186.58 | 569.66 / 174.22 / 150.26 | 44.03 → 0.00 |
| Provider and custom theme | 754.79 / 218.25 / 186.58 | 598.57 / 182.48 / 157.56 | 44.03 → 8.26 |
| Complete namespace | 755.14 / 218.51 / 186.79 | 760.21 / 219.85 / 188.99 | 44.29 → 45.63 |

The amounts above include the framework chunks referenced by each route's
initial HTML. Across the entire Next.js fixture, server JavaScript went from
**693.38 / 188.48 / 160.87** to **705.66 / 190.81 / 163.83 kB**.
The full catalogue and interactive Next routes gained 1.34 kB and 0.58 kB gzip
respectively. The static route ships the same client JavaScript as the
framework-only route.

## Package, dependencies and build times

The npm tarball went from **1,310,839 to 1,315,819 bytes**, including the
distribution notices added in the final review. The installed package went
from **2,723,621 to 2,756,425 bytes**, excluding dependencies.

| Published files | Baseline raw / gzip / Brotli kB | Optimised raw / gzip / Brotli kB |
| --- | --- | --- |
| All JavaScript | 337.17 / 59.77 / 47.44 | 341.83 / 61.82 / 50.65 |
| Web entry file | 294.02 / 50.62 / 39.49 | 0.48 / 0.25 / 0.21 |
| Web entry and its JS graph | 294.46 / 50.87 / 39.69 | 298.94 / 52.95 / 42.91 |
| Native entry file | 42.71 / 8.90 / 7.75 | 42.88 / 8.88 / 7.74 |
| Native entry and its JS graph | 43.14 / 9.14 / 7.94 | 43.51 / 9.19 / 7.99 |
| TypeScript declarations | 128.24 / 16.50 / 13.97 | 128.24 / 16.50 / 13.98 |
| Component CSS | 187.30 / 10.49 / 8.60 | 187.30 / 10.49 / 8.60 |
| Optional reset CSS | 3.51 / 1.30 / 1.08 | 3.51 / 1.30 / 1.08 |
| Optional font CSS | 4.24 / 0.68 / 0.58 | 4.24 / 0.68 / 0.58 |
| Web WOFF and WOFF2 assets | 419.19 / 419.46 / 418.62 | 419.19 / 419.46 / 418.62 |
| Native TTF assets | 1628.27 / 799.27 / 624.07 | 1628.27 / 799.27 / 624.07 |

| Runtime dependency | Distributed ESM raw / gzip / Brotli kB |
| --- | --- |
| @floating-ui/core | 88.58 / 22.30 / 19.57 |
| @floating-ui/dom | 71.04 / 20.77 / 18.07 |
| @floating-ui/utils | 10.25 / 3.08 / 2.69 |
| clsx | 0.39 / 0.24 / 0.19 |

Dependency rows include the ESM implementations distributed by each package.
The Vite module report shows the code each application actually retains.
React, React DOM and React Native are supplied by the application as peers.

The local package build took **17.91 s** before and **20.00 s** after.
Declaration emission accounted for **14.18 s** and **13.50 s** respectively.
Compiling the three independent CSS entries concurrently took **0.94 s** in an
isolated comparison, down from **1.89 s** sequentially. The consumer build timings
below include subprocess startup.

| Consumer production build | Baseline seconds | Optimised seconds |
| --- | --- | --- |
| React-only | 1.10 | 1.01 |
| Button | 1.06 | 0.98 |
| Button, Card, Input | 1.01 | 0.96 |
| Dialog, Select, DropdownMenu | 0.99 | 1.07 |
| Progress, Separator, Skeleton | 1.00 | 0.99 |
| Provider and custom theme | 1.00 | 1.15 |
| Complete namespace | 1.33 | 1.06 |
| All Next.js routes | 16.05 | 11.73 |

The NativeButton production ESM fixture with React and React Native external
went from **24.53 / 7.05 / 6.15** to
**8.95 / 3.28 / 2.88 kB**. With the React Native runtime
included in the iOS Metro fixture, the `Pressable` control emitted
**882.46 / 225.25 / 159.37 kB**, and replacing it with NativeButton emitted
**908.42 / 233.07 / 165.79 kB**. The two Metro builds took 38.54 s combined.
Metro bundles the native entry as a module.
The isolated ESM result measures the reduction available to a tree-shaking
bundler, while the Metro fixture verifies platform resolution and isolation.

## Regression budgets

CI checks the difference from each framework control in the same build.
Small fixtures have tighter limits to catch stray component or dependency
code. The larger routes allow for bundle and compression variation.

| Fixture | Vite measured / limit, gzip kB | Next.js measured / limit, gzip kB |
| --- | ---: | ---: |
| Button | 2.87 / 3.75 | 8.40 / 10.50 |
| Button, Card, Input | 3.86 / 5.00 | 8.40 / 10.50 |
| Dialog, Select, DropdownMenu | 17.23 / 19.50 | 27.12 / 49.50 |
| Progress, Separator, Skeleton | 1.02 / 1.50 | 0.00 / 0.00 |
| Provider and custom theme | 4.61 / 5.75 | 8.40 / 10.50 |
| Layout composition | 1.41 / 1.60 | 0.00 / 0.00 |
| Notifications | 8.048 / 9.00 | 29.363 / 30.00 |
| Complete namespace | 53.471 / 54.00 | 53.744 / 54.00 |

The notification review measured 53,471 incremental gzip bytes in Vite
and 53,744 in Next.js. Both complete-library fixtures have a 54,000-byte
limit to allow for the notification lifecycle code and compression variation.
The notification fixtures have their own limits of 9,000 and 30,000 bytes.
The Vite benchmark verifies that unrelated focused imports exclude
notification code. Package component CSS measured 11,954 gzip bytes and
9,582 Brotli bytes against limits of 12,100 and 9,700 bytes.

The Next.js namespace fixture builds separately and uses its own React
control. Turbopack can share chunks between routes within a build, so
including the namespace route in the focused build can make interaction
routes download code they do not import.

The static Next.js route must also match the control's raw client JavaScript
size. The native ESM limit is 4.00 kB gzip against 3.28 kB measured. With
`--metro`, the NativeButton limit is 10.00 kB gzip above the framework
control against 7.83 kB measured.

| Package asset | Measured | Limit |
| --- | ---: | ---: |
| Component CSS, gzip / Brotli | 11.90 / 9.52 kB | 12.10 / 9.70 kB |
| Optional reset CSS, gzip / Brotli | 1.30 / 1.08 kB | 1.50 / 1.25 kB |
| Optional font CSS, gzip / Brotli | 0.68 / 0.58 kB | 0.80 / 0.73 kB |
| npm tarball | 1,315,819 bytes | 1,380,000 bytes |

The component CSS limits apply to both the packed stylesheet and the CSS
emitted by each web fixture. The tarball limit leaves about 64 kB for
normal package growth and catches larger payload changes.

## Packed distribution verification

`pnpm check:ui-package` creates an npm tarball and checks its extracted
contents. CI runs it with `--skip-build` after the package build. Strict
publint and Are the Types Wrong? pass against the tarball. ATTW uses its
ESM-only profile for the root and native entry points, covering Node ESM
and bundler type resolution. The five CSS and WOFF2 subpaths are validated
as packed assets. The TypeScript profile excludes legacy Node10 and
CommonJS resolution. [publint CLI](https://publint.dev/docs/cli) · [Are the Types Wrong? CLI](https://www.npmjs.com/package/@arethetypeswrong/cli)

The packed contract matches `f2acecc` for all seven public import paths
and the native setup CLI. The check compares 153 web and 32 native runtime
exports and their defined React display names, plus 467 web and 139 native
declaration exports and their type/value kinds. It walks all 14 reachable
JavaScript and declaration modules in the archive, including the four new
internal web entry files and their generated shared chunks. The React 18
and 19 consumer fixtures exercise strict declarations and actual SSR,
hydration and App Router imports.

For an intentional additive component export, run
`pnpm check:ui-package --update-additions` and review and commit the snapshot
diff. The command records new runtime and declaration rows from the validated
tarball. It rejects removed exports, changed display names and changes to
existing declaration type/value kinds before writing. The normal CI check
still requires every export to be recorded and verifies the existing import
paths separately. The React consumer fixtures cover representative declaration
signatures.

The font audit checked the upstream licences and the embedded copyright
and licence records in all 19 web fonts and six native TTFs. The tarball contains
the original SIL Open Font License 1.1 notices from the locked Fontsource
and Expo packages for all three families. The build copies the original
notice files verbatim. [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/)

| Family | Web source and notice | Native source and notice |
| --- | --- | --- |
| Inter | Fontsource Variable 5.3.0, 2016 Inter Project Authors | Expo 0.4.2, 2020 Inter Project Authors; the TTFs embed the 2016 notice |
| Anton | Fontsource 5.3.0, 2020 Anton Project Authors | Expo 0.4.2, 2020 Anton Project Authors |
| Bangers | Fontsource 5.3.0, 2010 Bangers Project Authors | Expo 0.4.1, 2010 Bangers Project Authors |

The web notices are under `dist/fonts/<family>/OFL.txt`. The native notices
are under `dist/native/licenses/`, alongside the supplementary Inter
copyright text from the TTFs. Keeping the native notices outside the font
asset directory preserves the native linker's input. Swirski's own MIT
notice is included at `dist/LICENSE`.

## Tree shaking and entry points

The old build treated the top-level `displayName` assignment on each
`forwardRef` component as an observable effect. Vite retained 134 exports from
the web entry in the Button-only build, including Loader, Cursor and the entire
Floating UI dependency chain. Single-consumer builds now discard unused
component initializers, unrelated contexts and Cursor presets. The initializer
still assigns the same React DevTools name when a component is used.
Floating UI appears in the interactive fixture and is absent from the Button
and Button/Card/Input fixtures. The complete namespace fixture deliberately
enumerates exports and continues to ship the full API.

The package still marks CSS imports as side effects. JS entries and shared
chunks can be pruned. The complete web fixture includes one copy of each
Floating UI module and one copy of `clsx`. Common code such as Button style
configuration is shared between web and native without importing UI code from
the other platform. Browser builds contain no native marker; the Metro bundle
graph includes only the native entry and its shared internal chunk from Swirski.

The Button-only public subpath prototype demonstrated that App Router routes
could load a much smaller client entry. The published root instead routes
Button, Card, Field and the provider through a dedicated internal client entry.
The prototype shipped **177.30 kB** gzip on the
Button route, versus **218.70 kB** through its shared root client entry.
The final root ships **182.48 kB** with the small primitives group.
In Vite, the prototype's subpath and the final root shipped identical Button
bundles. All 153 web root exports and their existing React display names matched
the baseline.

## Server Components

The npm root re-exports client features through their client modules and serves
`createSwirskiTheme`, `resolveSwirskiTheme`, exported theme defaults and presets,
`Loader`, `Progress`, `Separator` and `Skeleton` through server-compatible
modules. The four components use only rendering code and presentation helpers.
Context, portal, event and effect-based components, including overlays and
SwirskiProvider, still execute across a client boundary. A Server Component can
configure the theme and render the provider with that serializable configuration.
Client handlers and function refs belong in Client Components. [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

Static presentational exports such as the decorative grids, HeroLead and
non-interactive table parts merit a follow-up if an application relies on
static-only routes using them. Some non-interactive-looking exports consume
window-backed hooks, theme or compound state, or support client-only composition.
The audit keeps those contracts and limits the changed server-facing exports
to the verified group.

The packed React 18 and 19 tests check strict TypeScript declarations, Vite SSR
and hydration, and production App Router rendering and hydration. They render
a server-created theme and Progress alongside the existing client interaction
probe.

## CSS and assets

The production CSS is minified by Tailwind. The npm selector expansion runs
after compilation so older browsers within the Tailwind v4 baseline receive
the existing zero-specificity isolation guards without native `@scope`.
The npm and source-registry paths keep their existing browser requirements.
The packed component, reset and font stylesheets matched the baseline byte for
byte.
The minified CSS measured **63.04 / 9.24 / 7.77 kB** before applying the npm
selector guards and **187.30 / 10.49 / 8.60 kB** after. The guard
expansion added 1.25 kB gzip and 0.84 kB Brotli. The built stylesheet contains
666 selector rules with declarations and no exact duplicates
with the same selector, declarations and at-rule context. Repeated
declarations across utilities and conditional rules remain part of their
cascade behaviour.

All web fixtures that opt into the component stylesheet receive the same CSS.
A general stylesheet includes utilities unused by an individual application,
including overlay backdrop utilities and Loader's `swirski-pixel-bounce`
animation in a Button-only app. Component
utility pruning would require a separate opt-in consumer build or multiple
stylesheets with load-order rules. The package keeps a single interoperable
precompiled stylesheet. This keeps normal Tailwind and non-Tailwind use,
provider-free tokens, nested provider variables, and scoped resets consistent.

Fonts and the global reset are optional CSS imports. Neither is pulled into the
test applications by the component stylesheet. The fonts are the largest part
of the installed package, primarily from the React Native TTFs. Web WOFF2 files
are already compressed and browser requests depend on the font face and glyphs
used. Native fonts remain part of the native setup command and are absent from
the measured browser bundles.

The Metro fixture verifies iOS production JavaScript output and package-export
resolution with Metro 0.81.5 and React Native 0.76.9. It does not measure Hermes
bytecode, iOS or Android application binaries, or on-device runtime performance.
## Client boundaries in the packed web entry

The root export remains `@swirski/ui`. The build derives internal component-family entry points from the source barrel, preserves its declaration entry, and emits explicit named re-exports from the generated JS facade. React client directives sit on the relevant family entries. The existing static layout, native form and pure theme exports remain available from the server. Internal chunks are implementation details and are outside the public export map.

A single client namespace caused real Dev routes to retain unused gallery, advanced form and notification code. Generating smaller entries while keeping wildcard re-exports still leaked those implementations. Explicit names let Turbopack resolve the actual client boundaries. Dev retained its theme provider, cursor, dock, navigation and mobile menu throughout the comparison.

| Dev route | Original gzip | Migration gzip | Candidate gzip | Original / migration / candidate UI source bytes |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 242,229 | 258,676 | 225,949 | 102,400 / 215,038 / 70,530 |
| Contact | 224,397 | 253,740 | 222,020 | 102,400 / 215,038 / 77,423 |
| Brainial | 232,707 | 257,637 | 224,232 | 102,400 / 215,038 / 67,667 |

The isolated Dev candidate uses Next.js 16.2.4 and React 19.2.4. Gzip totals sum distinct initial script references compressed individually with Node's default gzip. Attribution sums Swirski UI browser JavaScript source parts from `next experimental-analyze --output`, before compression. Cursor and navigation remain shared at approximately 13.9 KB and 10.7 KB respectively. The sampled initial scripts contain no ImageGallery, MultiSelect, NumberInput or ToastViewport markers. ViewportVideo appears on the homepage and NativeSelect on contact.

Reproduce the packed fixtures with `pnpm install --frozen-lockfile`, `pnpm build:ui` and `pnpm measure:ui --skip-build --next --check`. The existing CI job runs this command. The new routes cover static rendering, a portfolio shell, contact, video and gallery separately, providers, and a mixed server/client page. They report raw, gzip and Brotli sizes, with budgets above the framework control and checks for unrelated implementation markers independent of chunk filenames.

| Packed Next.js route | Additional raw B | Additional gzip B | Gzip budget B |
| --- | ---: | ---: | ---: |
| Static | 0 | 0 | 0 |
| Portfolio | 85,856 | 26,889 | 31,000 |
| Contact | 18,352 | 5,274 | 7,000 |
| Video | 4,832 | 2,231 | 3,200 |
| Gallery | 26,010 | 8,499 | 10,500 |
| Providers | 42,469 | 12,055 | 15,000 |
| Mixed | 8,606 | 3,284 | 4,500 |

All seven emitted route samples were clear of their excluded implementation markers.

To reproduce the Dev comparison, pack the built package with `npm pack --ignore-scripts` from `packages/ui`. In an isolated Dev worktree at the migration revision, install the archive and run `pnpm build` then `pnpm start` with dummy email configuration and mocked transport. Sum gzip for each distinct script referenced by the initial HTML. Keep the candidate out of the Dev migration lockfile until the upstream change is merged.
