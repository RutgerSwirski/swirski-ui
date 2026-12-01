import { NavigationGroup, NavigationItem } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const navigationGroupComponentDoc: ComponentDoc = {
  slug: "navigation-group",
  title: "Navigation Group",
  description: "Semantic route links for catalogue views, settings destinations and documentation sections.",
  category: "Navigation",
  importCode: 'import { NavigationGroup, NavigationItem } from "@swirski/ui";',
  usageCode: `<NavigationGroup aria-label="Catalogue views">
  <NavigationItem href="/pieces" active>All</NavigationItem>
  <NavigationItem href="/pieces?status=available">Available</NavigationItem>
</NavigationGroup>`,
  compositionCode: `<NavigationItem href="/pieces" renderLink={(props) => <Link {...props} />}>
  Browse pieces
</NavigationItem>`,
  preview: <NavigationGroup aria-label="Catalogue views">
    <NavigationItem active href="/examples/catalogue">All</NavigationItem>
    <NavigationItem href="/examples/catalogue?status=available">Available</NavigationItem>
    <NavigationItem href="/examples/catalogue?status=archive">Archive</NavigationItem>
  </NavigationGroup>,
};
