# Server-rendered catalogue

The [workshop catalogue example](https://ui.swirski.dev/examples/catalogue) keeps search, filtering, sorting, and page selection in the URL. Its source is under `apps/docs/app/examples/catalogue`.

| API | Server Component entry | Usage |
| --- | --- | --- |
| `NativeSelect` | Server-safe | Pass native attributes and `option` or `optgroup` children. Use `controlSize` for visual sizing and `size` for native visible rows. Use `defaultValue` for native GET/POST and reset. Handlers and controlled values with client-side state belong in a client component. |
| `LinkPagination` | Server-safe | Supply hrefs for the visible window and omit unavailable boundary links. Supply `ellipses` with an ascending sparse page list. Use `renderLink` locally in a server module to compose Next Link. |
| `NavigationGroup` and `NavigationItem` | Server-safe | Label the landmark and set `active` or explicit `aria-current` on the current destination. Supply `renderLink` in the same server module for Next Link. Groups wrap horizontally or support vertical orientation. |
| `NativeFilterBar` | Server-safe | Use `disclosure="native"` for details/summary or `disclosure="static"` for always-visible controls. Use `clearHref` for URL clearing or `reset` for restoring the form's initial values. |
| `Select`, `Pagination`, `FilterBar` | Client boundaries | Existing custom selection, page callbacks, responsive disclosure and reset callbacks remain available for interactive applications. |

`NativeSelect` works with Field markup through explicit IDs. Pair FieldLabel's `htmlFor` with the select's `id`, pass hint/error IDs in `aria-describedby`, and pass `required`, `disabled`, and `invalid` to the select itself. The Field compounds use a client context and the server-safe select does not subscribe to it.

The catalogue form keeps the same native select before and after hydration. Progressive enhancement to a custom combobox is deferred. A follow-up should use the existing native control as the authoritative form control, reconcile live DOM values before enhancement, and test required validation, reset, browser-restored values, and focus handoff in all supported engines.

## Studio migration

| Studio implementation | Replacement |
| --- | --- |
| Catalogue category, collection, and sort selects | `NativeSelect` with the current GET field names and values |
| Catalogue page links | `LinkPagination` with Studio-generated hrefs and the current page window |
| All, Available, Archive links | `NavigationGroup` with `NavigationItem` and Next Link |
| Catalogue disclosure | `NativeFilterBar` with `defaultExpanded` for Studio's current initial state |
| Editorial links, sections, product cards, and captions | Follow-up for TextLink, Section, editorial Card, and Figure |
| Loading placeholders | Follow-up for Skeleton variants |
| Measurements and checkout totals | Follow-up for dense KeyValueList presentation |
