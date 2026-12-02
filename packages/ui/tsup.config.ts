import { defineConfig } from "tsup";
import { webEntries } from "./scripts/web-entries.mjs";

export default defineConfig([
  {
    entry: {
      ...Object.fromEntries(webEntries.map(({ name, source }) => [name, source])),
      "web-layout": "src/web/layout.ts",
      "web-theme-tokens": "src/web/theme/theme-tokens.ts",
      "native/index": "src/native/index.ts",
    },
    format: ["esm"],
    clean: true,
    splitting: true,
  },
  {
    // Internal JavaScript boundaries share the existing public declarations.
    entry: { index: "src/index.ts", "native/index": "src/native/index.ts" },
    format: ["esm"],
    dts: { only: true },
  },
]);
