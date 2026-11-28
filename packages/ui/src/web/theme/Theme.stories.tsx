import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../components/button";
import { Card, CardContent, CardTitle } from "../components/card";
import { InputField } from "../components/field";
import { SwirskiProvider } from "./SwirskiProvider";
import { swirskiThemePresets } from "./theme-tokens";

const meta = { title: "System/Theme presets", component: SwirskiProvider } satisfies Meta<typeof SwirskiProvider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Comparison: Story = {
  args: { children: null },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
      {Object.entries(swirskiThemePresets).flatMap(([name, theme]) =>
        (["light", "dark"] as const).map((scheme) => (
          <SwirskiProvider key={name + scheme} theme={theme} colorScheme={scheme} style={{ padding: 16 }}>
            <Card interactive={false}>
              <CardContent style={{ display: "grid", gap: 16 }}>
                <CardTitle size="sm">{name} / {scheme}</CardTitle>
                <InputField label="Email address" type="email" />
                <Button>Subscribe</Button>
              </CardContent>
            </Card>
          </SwirskiProvider>
        )),
      )}
    </div>
  ),
};
