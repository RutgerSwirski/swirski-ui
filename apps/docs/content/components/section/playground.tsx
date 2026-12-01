"use client";

import { Section } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const sectionPlayground: PlaygroundDefinition = {
  controls: [{ name: "width", label: "width", type: "select", options: ["reading","full"], defaultValue: "reading" }],
  render: ({ width }) => (<Section aria-labelledby="sample-heading" width={width as "reading" | "full"}><h2 id="sample-heading">Workshop notes</h2><p>Made in small batches.</p></Section>),
  getCode: ({ width }) => "<Section aria-labelledby=\"sample-heading\" width=\"reading\"><h2 id=\"sample-heading\">Workshop notes</h2><p>Made in small batches.</p></Section>".replace("reading", String(width)),
};
