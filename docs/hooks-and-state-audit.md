# Hooks and state reliability audit

Baseline is main at `0c0e0d9`, after PR #64.

## Inventory

| Surface | State and lifecycle |
| --- | --- |
| `useControllableState`, `useDisclosure` | Controlled prop or local state. Used by Tabs, Dialog, Drawer, Popover, DropdownMenu and MobileMenu. |
| `useLocalStorage` | Browser storage, fallback state, reset and `storage` events. Cursor has separate validated preference storage. |
| `useMediaQuery`, `useReducedMotion` | Browser media-query snapshots and runtime changes. Native press animation uses AccessibilityInfo and Animated. |
| `useClickOutside`, `useEscapeKey`, `usePortalRoot` | Standalone pointer and keyboard listeners and the provider-aware portal host. Overlay components coordinate through `useOverlayLayer` and `useModalOverlay`, with focus, inertness, scroll lock and observer cleanup. |
| `useClipboard`, `useIsPathnameActive` | Clipboard capability, status timeout and imperative methods. Path matching is pure and reads the caller's router pathname. |
| `useSwirskiTheme`, `useNativeSwirskiTheme` | Web theme lineage, CSS variables and portal host. Native theme lineage and native font configuration. |
| `useSwirskiCursor`, `useToast` | Cursor selection, global body cursor and press/release effects. Toast snapshot, announcement and dismissal. |
| Other contexts | Accordion styles, Card web/native styles, Tabs, Field, Navbar, MobileMenu, Dialog, Drawer, DropdownMenu, Popover and overlay ancestry. Field registers control, label, description and error IDs. |
| Native layout and motion | Pattern layout records measured dimensions. Native Card and Button use animated spring values. |
| Native and browser controls | Select has its own value and disclosure state, reset listener and typeahead timer. Checkbox uses native checked state plus a mixed-state property. Accordion uses native details. Slider, RadioGroup, Switch, Input and Textarea delegate native value/reset behavior to their underlying controls. |
| Scheduled work | Overlay focus, DropdownMenu opening and Floating UI positioning use asynchronous work. Select and DropdownMenu run typeahead timers, Tooltip delays hover dismissal, and Clipboard clears copy feedback. The scoped CSS rules govern decorative motion. |

## Reproduction targets

| Impact | Reproduction |
| --- | --- |
| High | Set two functional values in one batch. The second setter reads the previous render instead of the first update. |
| High | Mount two storage hooks with one key, write in the first, then clear storage in a second tab. The first scenario leaves the peer stale and the second leaves both stale. Restrict storage and reset to reproduce a thrown exception. |
| High | Mount slotted MobileMenu controls with disabled and an anchor child. Activate the anchor and observe the disclosure state and activation. Set a false busy state on a loading Button's child. |
| Medium | Remove `matchMedia` or mount many controls on the same query. Observe the error or one subscription per control. |
| Medium | Mount many native Buttons or Cards, then change reduced motion while a spring is active. Count native subscriptions and check that stale preference reads cannot restart motion. |
| Medium | Physically toggle a controlled Accordion whose owner ignores the request or group sibling details using a native name. Confirm the final open state and native event semantics. |
| Medium | Run Clipboard fallback when the native copy command returns false or throws. Check stale status timeout and temporary DOM cleanup. |
| Medium | Open or use document-owned hooks inside an embedded document or Shadow DOM. Verify cancellation, focus, inertness and cleanup in the correct document. |
| Medium | Mount multiple CursorProviders, then unmount them out of order. Inspect the body cursor and its CSS variables. |
| Review against existing guarantees | Controlled Checkbox mixed state, native form reset, dynamic Field registration, theme isolation and nested portal inheritance, and Focus behavior when controls change disabled state. |

## Hook contracts and fixes

- **Controlled state and disclosure.** Uncontrolled functional updates resolve in dispatch order, including within a React batch or transition. `onChange` still runs synchronously once per setter call, including requests for an identical value. Controlled updaters read the latest committed prop, including when the owner rejects a change. Popover, mobile menu and dropdown triggers use functional toggles so batched activations compose. Keep the control mode fixed after mount. A mode switch logs a development warning once and the uncontrolled branch resumes its last local value. Treat updater functions as pure.
- **Storage.** SSR and initial hydration use the documented default. The client reads the active key after commit. Already mounted hooks for the same key share serialized writes and resets synchronously. Cross-tab notifications also handle whole-store clears. Reset attempts to remove the key and restores each consumer's own default. Malformed values fall back without overwriting the input. When storage rejects a write, valid serialized updates still reach the mounted same-tab hooks. A serialization failure keeps the updated value in the initiating hook only. Hooks on one key should agree on the codec. Direct same-tab writes outside this hook use the browser's usual storage event rules. Cross-tab read-modify-write is not transactional.
- **External stores.** Media queries use React's external-store API with the caller's SSR snapshot and one live listener per query. Modern and legacy matchMedia listeners clean up when the last consumer leaves. A missing or throwing matchMedia falls back to the supplied value. Reduced motion uses that same path. Storage keeps per-instance decoded state so custom codecs and serialization failures can preserve their local values.
- **Clipboard and URL matching.** Clipboard reports an error and rejects when permission or the copy command fails. Fallback DOM is always removed. A new successful copy restarts the feedback timer. Reset and unmount invalidate pending copy feedback. Path matching compares normalized path segments and ignores queries, fragments and trailing slashes. The root matches only itself. Malformed URLs produce a non-match.
- **Event hooks.** Click-outside follows the referenced element's document and the composed event path. Escape accepts a document, window or element target. Both respect default prevention and remove their listeners. A React portal outside the referenced DOM subtree is outside for this standalone hook. Use the shared overlay layer for nested and portalled disclosure surfaces.
- **Overlay and portal lifecycle.** The shared stack keeps one dismissal listener pair per document, with separate focus, inertness and scroll lock ownership. The closest open layer handles Escape and outside pointers. Initially open floating layers bind from the trigger root while their portal host mounts. Provider portal hosts scope nested themes. The public `usePortalRoot` returns null while its host is mounting and defaults to the global document body outside a provider. For an iframe render, install a SwirskiProvider within that document so its portal host follows the rendered subtree.
- **Native motion and theme.** Two mounted press controls use one native preference listener and one initial query, down from two of each. The last unmount removes the listener and invalidates its pending read. A preference change cancels and resets an active spring. Unknown preferences and app-reduced motion use static feedback. Each provider resolves Classic, Minimal or Industrial once per scheme, theme layer stack and font configuration revision. Descendants share that snapshot. Standalone use shares a Classic snapshot. Update font families through `configureSwirskiNativeFonts` and treat returned theme snapshots as read-only.
- **Field, toast and compound state.** Presentation-only Field rerenders preserve the context reference and generated ID. Description and error changes still update ARIA connections. Toast actions have stable references across updates. Existing web theme resolution already memoizes the lineage and token snapshot. The audit kept compound context isolation and web theme/portal ownership in place.
- **Control edge cases.** Disabled slotted MobileMenu and Button controls block activation and preserve the component's disabled or busy state when child attributes disagree. With controlled Accordion, summary activations request owner changes before native details can flip or affect grouped siblings. Uncontrolled disclosure and native named grouping retain platform behavior. Controlled Checkbox already restored its mixed property after native activation. Browser coverage checks the property and the independent checked value.
- **Cursor.** Body cursor ownership follows provider mount order per document. Removing either provider restores the appropriate prior owner and preserves original inline CSS priorities when the last provider leaves. Motion preference changes clear pressed state and release listeners. Custom cursor CSS retains the existing pointer and reduced-motion media constraints.

## Open Shadow DOM modals

Mount a `SwirskiProvider` inside the open shadow root to scope the modal's
portal host there. The pre-fix background walk could make the host or its light
DOM ancestor inert because regular DOM containment stops at the shadow boundary.
The walk now keeps the host path interactive and makes sibling background
content inert on both sides of the boundary. It also tracks background content
inserted into the modal's shadow root while open.

The packed browser fixtures check Dialog and Drawer focus containment, focus
restoration, Escape, backdrop dismissal and inert cleanup. Load the component
stylesheet inside the shadow root because document styles do not cross it.

## Remaining limitations

The native checks use mocked hosts and a Metro iOS JavaScript bundle. Physical iOS and Android validation should cover accessibility preference propagation while pressed, spring cancellation, native font registration and nested dark themes. Closed shadow roots, projected slot layouts, focusable controls inside additional shadow roots within a modal and embedded screen-reader behavior are outside the verified coverage. If you combine controlled `details` items with the same native `name`, keep the controlled values consistent with the browser's exclusive group contract.

## Measured package impact

A packed production run measured the following gzip sizes against the PR #64
baseline. The existing Vite, Next.js, CSS, tarball and native budgets passed.

| Fixture | PR #64 | Reliability update |
| --- | ---: | ---: |
| Vite Button | 70.37 kB | 70.49 kB |
| Vite Dialog, Select and DropdownMenu | 84.22 kB | 84.73 kB |
| Vite complete namespace | 110.67 kB | 112.24 kB |
| Next.js Button | 182.48 kB | 182.62 kB |
| Next.js static route | 174.22 kB | 174.22 kB |
| Next.js complete namespace | 219.85 kB | 221.33 kB |
| NativeButton ESM, peers external | 3.28 kB | 3.51 kB |

The native Metro increment measured 8.05 kB gzip, under its 10.00 kB limit.
The component stylesheet measured 10.49 kB gzip and 8.60 kB Brotli in both
builds. The tarball measured about 1.319 MB against the 1.380 MB limit.
The static Next.js route still sends the same JavaScript as the React-only
control. The packed public API snapshot, strict publint and ATTW passed. The
dependency manifests contain no new runtime dependencies.

## Regression verification

The packed Chromium, Firefox and WebKit fixtures exercise nested and initially
open overlays, touch, keyboard, modal focus and scroll restoration, native named
details groups, controlled mixed checkboxes, same-tab storage peers, cross-tab
writes and clears, run-time motion changes, axe and native HTML forms. Separate
React 18 and 19 fixtures check SSR defaults, hydration from pre-seeded storage,
batched state and Next.js App Router. Unit tests cover subscription cleanup,
clipboard timers, restricted storage, native preference races, font updates and
independent provider state. The package contract checks public declarations,
exports and internal chunks. The CLI builds copied source against its
ES2020 consumer target, and the docs and Storybook builds cover the examples.
