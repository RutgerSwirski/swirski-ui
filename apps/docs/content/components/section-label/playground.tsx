import { SectionLabel, type SectionLabelProps } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const sectionLabelPlayground: PlaygroundDefinition = {
  controls: [
    { name: "text", label: "Label", type: "text", defaultValue: "Latest work" },
    { name: "tone", label: "Tone", type: "select", defaultValue: "yellow", options: ["yellow", "white", "blue", "red"] },
    { name: "variant", label: "Variant", type: "select", defaultValue: "default", options: ["default", "flat"] },
  ],
  render: (values) => {
    const tone = values.tone as SectionLabelProps["tone"];
    const variant = values.variant as SectionLabelProps["variant"];
    return (
      <SectionLabel tone={tone} variant={variant}>{String(values.text)}</SectionLabel>
    );
  },
  getCode: (values) => `<SectionLabel tone=${JSON.stringify(values.tone)} variant=${JSON.stringify(values.variant)}>{${JSON.stringify(values.text)}}</SectionLabel>`,
};
