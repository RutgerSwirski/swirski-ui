import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      "web-client": "src/index.ts",
      "web-primitives": "src/web/primitives.ts",
      "web-static": "src/web/static.ts",
      "web-layout": "src/web/layout.ts",
      "web-theme": "src/web/theme/theme-tokens.ts",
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
