"use client";

import { NavigationGroup, NavigationItem } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const navigationGroupPlayground: PlaygroundDefinition = {
  controls: [
    { name: "orientation", label: "Orientation", type: "select", options: ["horizontal", "vertical"], defaultValue: "horizontal" },
    { name: "tone", label: "Tone", type: "select", options: ["yellow", "blue", "black"], defaultValue: "yellow" },
  ],
  render: ({ orientation, tone }) => (
    <NavigationGroup aria-label="Catalogue views" orientation={orientation as "horizontal" | "vertical"}>
      <NavigationItem active tone={tone as "blue" | "yellow" | "black"} href="/examples/catalogue">All</NavigationItem>
      <NavigationItem href="/examples/catalogue?status=available">Available</NavigationItem>
      <NavigationItem href="/examples/catalogue?status=archive">Archive</NavigationItem>
    </NavigationGroup>
  ),
  getCode: ({ orientation, tone }) => `<NavigationGroup aria-label="Catalogue views" orientation="${orientation}">
  <NavigationItem active tone="${tone}" href="/pieces">All</NavigationItem>
  <NavigationItem href="/pieces?status=available">Available</NavigationItem>
</NavigationGroup>`,
};
