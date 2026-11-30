import { Pagination } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const paginationComponentDoc: ComponentDoc = {
  slug: "pagination",
  title: "Pagination",
  description: "Callback page controls for applications and server-rendered links for catalogues and archives.",
  category: "Navigation",
  importCode: `import { Pagination } from "@swirski/ui";`,
  usageCode: `<Pagination page={2} total={5} />`,
  compositionCode: `<LinkPagination page={2} ellipses links={{
  previous: { href: "/pieces" },
  next: { href: "/pieces?page=3" },
  pages: [
    { page: 1, href: "/pieces" },
    { page: 2, href: "/pieces?page=2" },
    { page: 3, href: "/pieces?page=3" },
  ],
}} />`,
  preview: <Pagination page={2} total={5} />,
  props: [
    {
      name: "page",
      type: "number",
      required: true,
      description: "Current page.",
    },
    {
      name: "total",
      type: "number",
      required: true,
      description: "Total number of pages.",
    },
    {
      name: "onPageChange",
      type: "(page: number) => void",
      description: "Called when a page button is pressed.",
    },
  ],
};
