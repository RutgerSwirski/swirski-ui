import { HeroTitle, Title, Text, type TitleVariant } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const typographyPlayground: PlaygroundDefinition = {
  controls: [
    { name: "heading", label: "Heading", type: "text", defaultValue: "Made in the studio" },
    { name: "body", label: "Body", type: "text", defaultValue: "A closer look at the process." },
    { name: "variant", label: "Heading treatment", type: "select", defaultValue: "outline", options: ["default", "plain", "outline", "offset", "highlight", "inverse", "underline"] },
    { name: "hero", label: "Display scale", type: "boolean", defaultValue: false },
  ],
  render: ({ heading, body, variant, hero }) => {
    const Heading = hero ? HeroTitle : Title;
    return <div className="space-y-3"><Heading order={2} variant={variant as TitleVariant}>{String(heading)}</Heading><Text>{String(body)}</Text></div>;
  },
  getCode: ({ heading, body, variant, hero }) => {
    const tag = hero ? "HeroTitle" : "Title";
    return `<${tag} order={2} variant=${JSON.stringify(variant)}>{${JSON.stringify(heading)}}</${tag}>\n<Text>{${JSON.stringify(body)}}</Text>`;
  },
};
