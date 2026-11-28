import { createRequire, registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const web = await import("@swirski/ui");
const require = createRequire(import.meta.resolve("@swirski/ui"));
const nativeWebUrl = require.resolve("react-native-web");
const bridge = `import peer from ${JSON.stringify(pathToFileURL(nativeWebUrl).href)};
export const { AccessibilityInfo, Animated, Platform, Pressable, StyleSheet, Text, View } = peer;`;
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "react-native") {
      // React Native's runtime uses Flow. Read the native module's exports with
      // its supported web peer and exercise the real runtime in the Metro fixture.
      return { url: `data:text/javascript,${encodeURIComponent(bridge)}`, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});
const native = await import("@swirski/ui/native");
hooks.deregister();

const describe = (namespace) => Object.keys(namespace).map((name) => {
  const displayName = namespace[name]?.displayName;
  return displayName ? [name, displayName] : [name];
});
console.log(JSON.stringify({ web: describe(web), native: describe(native) }));
