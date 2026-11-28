import {
  Button,
  Grid,
  SwirskiProvider,
  Text,
  Title,
} from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const swirskiProviderComponentDoc: ComponentDoc = {
  slug: "swirski-provider",
  title: "SwirskiProvider",
  description:
    "Theme provider for primitive, semantic and component tokens, with light and dark presets and nested overrides.",
  category: "Theming",
  importCode: `import { SwirskiProvider, createSwirskiTheme } from "@swirski/ui";`,
  usageCode: `const theme = createSwirskiTheme({
  semantic: { primary: "#234779", onPrimary: "#ffffff" },
  primitive: { borderWidth: "2px", radius: { md: "8px" } },
  components: { button: { weight: "700" } },
});

<SwirskiProvider theme={theme}>
  <Button>Save changes</Button>
</SwirskiProvider>`,
  preview: (
    <SwirskiProvider
      theme={{
        colorBlue: "#5E2BFF",
        colorYellow: "#B8FF3D",
        colorShadow: "#5E2BFF",
      }}
    >
      <Grid className="max-w-md gap-4 border-4 border-[color:var(--sw-color-ink)] bg-[var(--sw-color-paper)] p-5 shadow-[var(--sw-shadow-md)]">
        <Title order={3} size="h4">
          Token tuned
        </Title>
        <Text tone="muted" weight="bold">
          Components inside the provider read the same CSS variables.
        </Text>
        <Button>Theme button</Button>
      </Grid>
    </SwirskiProvider>
  ),
  props: [
    {
      name: "colorScheme",
      type: '"light" | "dark"',
      defaultValue: '"light"',
      description: "Selects the default light or dark token set.",
    },
    {
      name: "theme",
      type: "SwirskiTheme",
      description:
        "Overrides tokens or adds custom CSS variables. Pair colorBlue, colorYellow and colorRed with their colorOn* foregrounds for filled controls. Use colorBlueText, colorYellowText and colorRedText for accents on neutral surfaces.",
    },
    {
      name: "createSwirskiTheme",
      type: "(theme: SwirskiTheme) => SwirskiTheme",
      description: "Creates a typed partial theme definition for primitive, semantic, and component overrides.",
    },
    {
      name: "useSwirskiTheme",
      type: "() => SwirskiThemeTokens",
      description: "Reads the resolved theme inside React components.",
    },
  ],
};
