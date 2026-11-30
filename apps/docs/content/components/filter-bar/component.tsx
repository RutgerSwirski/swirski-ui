import { FilterBar, Input } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const filterBarComponentDoc: ComponentDoc = {
  slug: "filter-bar", title: "FilterBar", category: "Data Display",
  description: "Responsive filter layout with interactive, static and native disclosure options. The application owns filtering and URL state.",
  importCode: `import { FilterBar } from "@swirski/ui";`,
  usageCode: `<FilterBar search={<SearchField />} activeCount={activeCount} onReset={reset}><StatusFilter /><SortControl /></FilterBar>`,
  compositionCode: `<form action="/pieces" method="get">
  <NativeFilterBar clearHref="/pieces" defaultExpanded>
    <label>Category
      <NativeSelect name="category" defaultValue="">
        <option value="">All categories</option>
        <option value="bags">Bags</option>
      </NativeSelect>
    </label>
  </NativeFilterBar>
  <button type="submit">Apply filters</button>
</form>`,
  preview: <FilterBar search={<Input aria-label="Search" placeholder="Search archive" />} activeCount={1} onReset={() => undefined}><Input aria-label="Status" value="Available" readOnly /></FilterBar>,
  props: [
    { name: "search", type: "ReactNode", description: "App-owned search control." },
    { name: "activeCount", type: "number", defaultValue: "0", description: "Number shown on the mobile filters trigger." },
    { name: "onReset", type: "() => void", description: "Resets app-owned filter values." },
  ],
};
