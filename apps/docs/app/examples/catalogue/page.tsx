import Link from "next/link";
import { Button, Card, CardContent, CardTitle, Container, EmptyState, EmptyStateTitle, Grid, LinkPagination, NativeFilterBar, NativeSelect, NavigationGroup, NavigationItem, Text, Title } from "@swirski/ui";

const pieces = [
  { title: "Workwear jacket", category: "jackets", collection: "workshop", price: 240, archived: false },
  { title: "Canvas field bag", category: "bags", collection: "workshop", price: 110, archived: false },
  { title: "Patchwork chore coat", category: "jackets", collection: "archive", price: 310, archived: true },
  { title: "Denim shoulder bag", category: "bags", collection: "archive", price: 95, archived: true },
];

type Query = Record<string, string | string[] | undefined>;

export default async function CataloguePage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const read = (key: string) => typeof query[key] === "string" ? query[key] : "";
  const filters = { q: read("q"), category: read("category"), collection: read("collection"), sort: read("sort") };
  const status = read("status");
  function href(nextStatus: string, page = 1) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...filters, status: nextStatus, page: page === 1 ? "" : String(page) })) {
      if (value) params.set(key, value);
    }
    return `?${params}`;
  }
  const matches = pieces.filter((piece) =>
    (!status || piece.archived === (status === "archive")) &&
    (!filters.category || piece.category === filters.category) &&
    (!filters.collection || piece.collection === filters.collection) &&
    piece.title.toLowerCase().includes(filters.q.trim().toLowerCase()));
  if (filters.sort === "price") matches.sort((a, b) => a.price - b.price);
  const total = Math.ceil(matches.length / 2);
  const page = Math.min(Math.max(1, Number.parseInt(read("page"), 10) || 1), total || 1);
  return (
    <Container className="space-y-6 py-10">
      <Title>Workshop catalogue</Title>
      <NavigationGroup aria-label="Catalogue views">
        {[["", "All"], ["available", "Available"], ["archive", "Archive"]].map(([value, label]) =>
          <NavigationItem key={label} href={href(value)} active={status === value} renderLink={(link) => <Link {...link} />}>{label}</NavigationItem>)}
      </NavigationGroup>
      <form method="get" aria-label="Find pieces" key={href(status)}>
        {status && <input type="hidden" name="status" value={status} />}
        <NativeFilterBar clearHref="?" resetLabel="Clear filters" search={
          <label className="grid gap-2 font-bold">Search
            <input type="search" name="q" defaultValue={filters.q} className="min-h-12 border-2 border-current bg-transparent px-3" />
          </label>
        }>
          <label className="grid gap-2 font-bold">Category<NativeSelect name="category" defaultValue={filters.category}>
            <option value="">All categories</option><option value="jackets">Jackets</option><option value="bags">Bags</option>
          </NativeSelect></label>
          <label className="grid gap-2 font-bold">Collection<NativeSelect name="collection" defaultValue={filters.collection}>
            <option value="">All collections</option><option value="workshop">Workshop</option><option value="archive">Archive</option>
          </NativeSelect></label>
          <label className="grid gap-2 font-bold">Sort<NativeSelect name="sort" defaultValue={filters.sort}>
            <option value="">Featured</option><option value="price">Price, low to high</option>
          </NativeSelect></label>
        </NativeFilterBar>
        <Button type="submit" className="mt-4">Apply filters</Button>
      </form>
      <Text>{matches.length} pieces</Text>
      {matches.length ? <Grid className="grid-cols-1 sm:grid-cols-2" gap="md">
        {matches.slice((page - 1) * 2, page * 2).map((piece) => <Card key={piece.title}>
          <CardContent><CardTitle>{piece.title}</CardTitle><Text>€{piece.price}</Text></CardContent>
        </Card>)}
      </Grid> : <EmptyState><EmptyStateTitle>No pieces match your filters</EmptyStateTitle></EmptyState>}
      {total > 1 && <LinkPagination page={page} links={{
        previous: page > 1 ? { href: href(status, page - 1) } : undefined,
        next: page < total ? { href: href(status, page + 1) } : undefined,
        pages: Array.from({ length: total }, (_, index) => ({ page: index + 1, href: href(status, index + 1) })),
      }} />}
    </Container>
  );
}
