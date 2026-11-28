const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { getDefaultConfig } = require("@react-native/metro-config");
const { runBuild } = require("metro");

async function main() {
  const config = getDefaultConfig(__dirname);
  config.maxWorkers = 2;
  config.resolver.unstable_enablePackageExports = true;
  const options = { platform: "ios", dev: false, minify: true, sourceMap: true };
  await runBuild(config, { ...options, entry: "react-native.js", out: "framework-bundle", sourceMapUrl: "framework-bundle.map" });
  await runBuild(config, { ...options, entry: "native-button.js", out: "native-button-bundle", sourceMapUrl: "native-button-bundle.map" });
  const bundle = JSON.parse(readFileSync("native-button-bundle.map", "utf8"));
  const libraries = bundle.sources.filter((source) => /@swirski\/ui|@floating-ui|react-dom/.test(source));
  assert.ok(libraries.some((source) => source.endsWith("@swirski/ui/dist/native/index.js")));
  assert.ok(libraries.every((source) => !/\/dist\/(?:index|web-)|@floating-ui|react-dom/.test(source)));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
