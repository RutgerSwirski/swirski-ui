import { Container, type ContainerProps } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const containerPlayground: PlaygroundDefinition = {
  controls: [
    { name: "size", label: "Width", type: "select", defaultValue: "sm", options: ["sm", "md", "lg", "xl", "fluid"] },
  ],
  render: (values) => {
    const size = values.size as ContainerProps["size"];
    return (
      <Container size={size} className="border-2 border-current p-4">Page content</Container>
    );
  },
  getCode: (values) => `<Container size=${JSON.stringify(values.size)}>Page content</Container>`,
};
