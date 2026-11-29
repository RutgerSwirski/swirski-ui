import { FilterBar, Input } from "@swirski/ui";
import { useState } from "react";
import type { PlaygroundDefinition } from "../../types";

function FilterBarDemo({ defaultExpanded }: { defaultExpanded: boolean }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");

  return (
    <FilterBar
      className="w-full"
      defaultExpanded={defaultExpanded}
      activeCount={Number(Boolean(query.trim())) + Number(Boolean(status))}
      search={<Input aria-label="Search archive" value={query} onChange={(event) => setQuery(event.target.value)} />}
      onReset={() => { setQuery(""); setStatus(""); }}
    >
      <select aria-label="Status" value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="">All statuses</option>
        <option value="available">Available</option>
        <option value="archived">Archived</option>
      </select>
    </FilterBar>
  );
}

export const filterBarPlayground: PlaygroundDefinition = {
  controls: [
    { name: "expanded", label: "Start expanded on mobile", type: "boolean", defaultValue: true },
  ],
  render: ({ expanded }) => <FilterBarDemo key={String(expanded)} defaultExpanded={Boolean(expanded)} />,
  getCode: ({ expanded }) => `<FilterBar
  defaultExpanded={${Boolean(expanded)}}
  search={<SearchField />}
  activeCount={activeCount}
  onReset={resetFilters}
>
  <StatusFilter />
</FilterBar>`,
};
