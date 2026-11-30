import { Spacer } from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export const spacerPlayground: PlaygroundDefinition = {
  controls: [{ name: "choice", label: "Spacing", type: "select", defaultValue: "flexible", options: ["flexible","sm","xl"] }],
  render: (values) => {
    const choice = String(values.choice);
    return (<div className="flex min-w-52"><span>Leading</span><Spacer size={choice === "flexible" ? undefined : choice} /><span>Trailing</span></div>);
  },
  getCode: ({ choice }) => `<div style={{ display: "flex" }}><span>Leading</span><Spacer size={${choice === "flexible" ? "undefined" : JSON.stringify(choice)}} /><span>Trailing</span></div>`,
};
