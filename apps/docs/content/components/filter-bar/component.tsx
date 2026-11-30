import { FilterBar, Input } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const filterBarComponentDoc: ComponentDoc = {
  slug: "filter-bar", title: "FilterBar", category: "Data Display",
  description: "Responsive search and filter layout with an active count and reset action; filtering and URL state remain app-owned.",
  importCode: `import { FilterBar } from "@swirski/ui";`,
  usageCode: `<FilterBar search={<SearchField />} activeCount={activeCount} onReset={reset}><StatusFilter /><SortControl /></FilterBar>`,
  preview: <FilterBar search={<Input aria-label="Search" placeholder="Search archive" />} activeCount={1} onReset={() => undefined}><Input aria-label="Status" value="Available" readOnly /></FilterBar>,
  props: [
    { name: "search", type: "ReactNode", description: "App-owned search control." },
    { name: "activeCount", type: "number", defaultValue: "0", description: "Number shown on the mobile filters trigger." },
    { name: "onReset", type: "() => void", description: "Resets app-owned filter values." },
  ],
};
