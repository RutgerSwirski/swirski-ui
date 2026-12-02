import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { scenarios } from "./fixtures/package-performance/scenarios.mjs";
import { consumerRoutes } from "./fixtures/package-performance/consumer-routes.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const ui = join(root, "packages/ui");
const fixture = mkdtempSync(join(tmpdir(), "swirski-performance-"));
const requireUi = createRequire(join(ui, "package.json"));
const requireDocs = createRequire(join(root, "apps/docs/package.json"));
const run = (command, args, cwd = fixture) => execFileSync(command, args, {
  cwd, env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" }, stdio: ["ignore", "pipe", "pipe"],
});
const timed = (action) => {
  const start = performance.now();
  const value = action();
  return { value, ms: Math.round(performance.now() - start) };
};
function files(path) {
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const item = join(path, entry.name);
    return entry.isDirectory() ? files(item) : entry.isFile() ? [item] : [];
  });
}
function sizes(paths) {
  return paths.reduce((total, path) => {
    const data = readFileSync(path);
    total.raw += data.length;
    total.gzip += gzipSync(data, { level: 9 }).length;
    total.brotli += brotliCompressSync(data, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;
    return total;
  }, { raw: 0, gzip: 0, brotli: 0 });
}
function moduleGraph(entry, seen = new Set()) {
  if (seen.has(entry)) return seen;
  seen.add(entry);
  const source = readFileSync(entry, "utf8");
  for (const match of source.matchAll(/(?:from\s*|import\s*)["'](\.[^"']+\.js)["']/g)) {
    moduleGraph(resolve(dirname(entry), match[1]), seen);
  }
  return seen;
}

function cssStats(path) {
  const postcss = requireUi("postcss");
  const root = postcss.parse(readFileSync(path, "utf8"));
  const rules = new Set();
  let selectorRules = 0;
  let duplicates = 0;
  root.walkRules((rule) => {
    const ancestors = [];
    for (let parent = rule.parent; parent.type !== "root"; parent = parent.parent) {
      ancestors.unshift([parent.name, parent.params]);
    }
    const declarations = rule.nodes.filter((node) => node.type === "decl");
    if (!declarations.length) return;
    selectorRules += 1;
    const key = JSON.stringify([ancestors, rule.selector,
      declarations.map(({ prop, value, important }) => [prop, value, Boolean(important)])]);
    if (rules.has(key)) duplicates += 1;
    rules.add(key);
  });
  return { selectorRules, duplicates };
}

const write = (path, data) => writeFileSync(join(fixture, path), data);
const js = (paths) => paths.filter((path) => /\.m?js$/.test(path));
const assetPath = /\.(woff2?|ttf|png|svg)$/;
const dependencyVersion = (name) => requireUi(`${name}/package.json`).version;
const install = (cwd) => run("npm", ["install", "--no-audit", "--no-fund", "--package-lock=false", "--prefer-offline"], cwd);

// Gzip bytes above each framework control. Keep enough headroom for bundler
// variation while catching a whole component or dependency leaking into a leaf.
const viteBudgets = { button: 3_750, basics: 5_000, interactions: 19_500, static: 1_500, themed: 5_750, layout: 1_600, notifications: 9_000, catalogue: 4_000, advancedForms: 17_000, alertDialog: 9_400, complete: 59_250 };
const nextBudgets = { button: 10_500, basics: 10_500, interactions: 49_500, static: 0, themed: 10_500, layout: 0, notifications: 30_000, catalogue: 0, editorial: 0, advancedForms: 23_200, alertDialog: 21_000, complete: 59_800 };
const cssBudgets = {
  styles: { gzip: 12_550, brotli: 10_150 },
  reset: { gzip: 1_500, brotli: 1_250 },
  fontCss: { gzip: 800, brotli: 725 },
};

function checkBudget(label, actual, limit) {
  assert.ok(actual <= limit, `${label} measured ${actual} bytes, exceeding its ${limit}-byte budget`);
}

function checkJavaScriptBudgets(framework, results, budgets) {
  for (const [name, limit] of Object.entries(budgets)) {
    checkBudget(`${framework} ${name} incremental gzip`, results[name].javascript.gzip - results.react.javascript.gzip, limit);
  }
}

function checkCssBudget(label, css, budgets) {
  assert.ok(css.raw > 0, `${label} is missing`);
  for (const [encoding, limit] of Object.entries(budgets)) {
    checkBudget(`${label} ${encoding}`, css[encoding], limit);
  }
}

function measureMetro(tarball) {
  const directory = join(fixture, "metro");
  mkdirSync(directory);
  const dependencies = {
    "@swirski/ui": `file:../${tarball}`,
    "@react-native/metro-config": "0.76.9",
    metro: "0.81.5",
    react: "18.3.1",
    "react-native": "0.76.9",
  };
  write("metro/package.json", JSON.stringify({ private: true, dependencies }));
  copyFileSync(join(root, "scripts/fixtures/package-performance/metro.cjs"), join(directory, "build.cjs"));
  const app = (imports, element) => `import React from "react";
import { AppRegistry } from "react-native";
${imports}
AppRegistry.registerComponent("PerformanceFixture", () => function App() {
  return ${element};
});`;
  write("metro/react-native.js", app('import { Pressable, Text } from "react-native";',
    'React.createElement(Pressable, { onPress: () => {} }, React.createElement(Text, null, "Save"))'));
  write("metro/native-button.js", app('import { NativeButton } from "@swirski/ui/native";',
    'React.createElement(NativeButton, { onPress: () => {} }, "Save")'));
  install(directory);
  const { ms } = timed(() => run(process.execPath, ["build.cjs"], directory));
  return { dependencies, ms, baseline: sizes([join(directory, "framework-bundle.js")]),
    nativeButton: sizes([join(directory, "native-button-bundle.js")]) };
}

try {
  const alternative = process.argv.find((arg) => arg.startsWith("--package-dir="))?.slice("--package-dir=".length);
  const build = alternative || process.argv.includes("--skip-build")
    ? undefined : timed(() => run("pnpm", ["build:ui"], root)).ms;
  const [pack] = JSON.parse(run("npm", ["pack", "--ignore-scripts", "--json", "--pack-destination", fixture], alternative ?? ui));
  const versions = Object.fromEntries(
    ["react", "react-dom", "vite", "typescript", "@types/react", "@types/react-dom"]
      .map((name) => [name, dependencyVersion(name)]),
  );
  if (process.argv.includes("--next")) {
    versions.next = requireDocs("next/package.json").version;
    versions["@types/node"] = requireDocs("@types/node/package.json").version;
  }
  write("package.json", JSON.stringify({ private: true, type: "module", dependencies: {
    ...versions, "@swirski/ui": `file:./${pack.filename}`,
  } }));
  install(fixture);

  const installed = join(fixture, "node_modules/@swirski/ui");
  const dist = join(installed, "dist");
  const packageFiles = files(installed);
  const installedMeta = JSON.parse(readFileSync(join(installed, "package.json"), "utf8"));
  const cases = { ...scenarios };
  if (installedMeta.exports["./button"]) {
    cases["button-subpath"] = {
      ...cases.button,
      imports: 'import { Button } from "@swirski/ui/button";',
    };
  }
  const webGraph = [...moduleGraph(join(dist, "index.js"))];
  const nativeGraph = [...moduleGraph(join(dist, "native/index.js"))];
  const dependencies = Object.fromEntries(readdirSync(join(fixture, "node_modules/@floating-ui")).map((name) => {
    const pkg = join(fixture, "node_modules/@floating-ui", name);
    return [`@floating-ui/${name}`, sizes(js(files(pkg)).filter((path) => path.endsWith(".mjs")))];
  }));
  dependencies.clsx = sizes([join(fixture, "node_modules/clsx/dist/clsx.mjs")]);

  const result = {
    node: process.version, versions, buildMs: build, tarball: pack.size,
    installed: packageFiles.reduce((sum, path) => sum + statSync(path).size, 0),
    package: {
      web: sizes(webGraph),
      native: sizes(nativeGraph),
      webEntry: sizes([join(dist, "index.js")]),
      nativeEntry: sizes([join(dist, "native/index.js")]),
      javascript: sizes(js(files(dist))),
      declarations: sizes(files(dist).filter((name) => name.endsWith(".d.ts"))),
      styles: sizes([join(dist, "styles.css")]),
      styleRules: cssStats(join(dist, "styles.css")),
      reset: sizes([join(dist, "reset.css")]),
      fontCss: sizes([join(dist, "fonts.css")]),
      webAssets: sizes(files(join(dist, "fonts")).filter((name) => assetPath.test(name))),
      nativeAssets: sizes(files(join(dist, "native/fonts")).filter((name) => assetPath.test(name))),
    },
    dependencies, vite: {},
  };

  write("index.html", "<!doctype html><html lang=en><title>Performance fixture</title><div id=root></div><script type=module src=/main.tsx></script></html>");
  write("vite.config.mjs", `export default {
    oxc: { jsx: { runtime: "automatic" } },
    plugins: [{ name: "module-sizes", generateBundle(_, output) {
      const chunks = Object.values(output).filter(item => item.type === "chunk");
      this.emitFile({type: "asset", fileName: "modules.json", source: JSON.stringify(
        chunks.flatMap(chunk => Object.entries(chunk.modules).map(([id, module]) => [id, module.renderedLength, module.renderedExports, module.removedExports]))
      )});
    }}]
  };`);
  for (const [name, { imports, content }] of Object.entries(cases)) {
    write("main.tsx", `import { createRoot } from "react-dom/client";
${name === "react" ? "" : 'import "@swirski/ui/styles.css";'}
${imports}
createRoot(document.querySelector("#root")!).render(${content});`);
    const ms = timed(() => run("npm", ["exec", "--", "vite", "build"])).ms;
    const output = join(fixture, "dist");
    const chunks = js(files(output));
    const bundle = chunks.map((path) => readFileSync(path, "utf8")).join("");
    const modules = JSON.parse(readFileSync(join(output, "modules.json"), "utf8"));
    const swirski = modules.filter(([id]) => id.includes("/@swirski/ui/") || id.includes("/@floating-ui/") || id.includes("/clsx/"));
    result.vite[name] = {
      ms, javascript: sizes(chunks), css: sizes(files(output).filter((path) => path.endsWith(".css"))),
      swirskiModules: swirski.map(([id, length, rendered, removed]) => ({
        id: id.split("/node_modules/").at(-1), length, rendered, removedCount: removed?.length ?? 0,
      })),
      markers: {
        loader: bundle.includes("swirski-pixel-bounce"),
        cursor: bundle.includes("swirski-cursor-pressed"),
        native: bundle.includes("reduceMotionChanged"),
        theme: bundle.includes("--sw-color-accent"),
        imageGallery: bundle.includes("Open fullscreen image"),
        mediaUploadField: bundle.includes("Drag files here"),
        flex: bundle.includes("--sw-flex-direction-base"),
        notifications: bundle.includes("Dismiss notification"),
        catalogue: bundle.includes("native-select"),
        advancedForms: bundle.includes("selection-popup") || bundle.includes("Decrease value"),
        alertDialog: bundle.includes("data-alert-dialog-cancel"),
      },
    };
  }
  write("native.mjs", 'import { NativeButton } from "@swirski/ui/native"; export { NativeButton };');
  write("native.config.mjs", `export default { build: { lib: { entry: "native.mjs", formats: ["es"], fileName: "native" }, rollupOptions: { external: ["react", "react/jsx-runtime", "react-native"] } } };`);
  run("npm", ["exec", "--", "vite", "build", "--config", "native.config.mjs"]);
  const nativeFiles = js(files(join(fixture, "dist")));
  const nativeText = nativeFiles.map((path) => readFileSync(path, "utf8")).join("");
  result.nativeBundle = { javascript: sizes(nativeFiles), webMarkers: /@floating-ui|react-dom|data-swirski-component/.test(nativeText) };

  if (versions.next) {
    mkdirSync(join(fixture, "app"));
    write("next.config.mjs", "export default { experimental: { cpus: 2 } };");
    write("app/layout.tsx", 'import type { ReactNode } from "react"; export default function Layout({children}: {children: ReactNode}) { return <html lang="en"><body>{children}</body></html>; }');
    const isolatedFeatures = ["advancedForms", "alertDialog"];
    const isolated = new Set(["complete", ...isolatedFeatures]);
    for (const [name, { imports, content }] of Object.entries(cases)) {
      if (isolated.has(name)) continue;
      mkdirSync(join(fixture, "app", name));
      const cssImport = name === "react" ? "" : 'import "@swirski/ui/styles.css";';
      const routeImports = name === "themed" && process.argv.includes("--legacy-theme")
        ? imports.replace(", createSwirskiTheme", "")
        : imports;
      const routeContent = name === "themed" && process.argv.includes("--legacy-theme")
        ? content.replace('createSwirskiTheme({ semantic: { primary: "#254d80" } })', '{ semantic: { primary: "#254d80" } }')
        : content;
      write(`app/${name}/page.tsx`, `${cssImport}\n${routeImports}\nexport default function Page() { return ${routeContent}; }`);
    }
    result.next = { ms: 0, routes: {} };
    for (const [name, { client, mixed, imports, content }] of Object.entries(consumerRoutes)) {
      mkdirSync(join(fixture, "app", name));
      if (mixed) {
        write(`app/${name}/counter.tsx`, '"use client";\nimport { useState } from "react";\nimport { Button } from "@swirski/ui";\nexport default function Counter() { const [count, setCount] = useState(0); return <Button onClick={() => setCount(count + 1)}>{count}</Button>; }');
      }
      write(`app/${name}/page.tsx`, `${client ? '"use client";\n' : ""}import "@swirski/ui/styles.css";\n${mixed ? 'import Counter from "./counter";\n' : ""}${imports}\nexport default function Page() { return ${content}; }`);
    }
    function readNextRoute(name) {
      const html = readFileSync(join(fixture, ".next/server/app", `${name}.html`), "utf8");
      const chunks = [...new Set([...html.matchAll(/(?:src|href)="\/_next\/([^"]+\.(?:js|css))"/g)].map((match) => join(fixture, ".next", match[1])))];
      const scripts = js(chunks);
      const source = scripts.map((path) => readFileSync(path, "utf8")).join("\n");
      return {
        javascript: sizes(scripts),
        ...(consumerRoutes[name] && {
          unrelatedComponents: consumerRoutes[name].excludes.filter((component) => source.includes(component)),
        }),
        advancedFormsMarker: scripts.some((path) => /selection-popup|Decrease value/.test(readFileSync(path, "utf8"))),
        alertDialogMarker: scripts.some((path) => readFileSync(path, "utf8").includes("data-alert-dialog-cancel")),
        css: sizes(chunks.filter((path) => path.endsWith(".css"))),
        serverMarkup: html.includes("<main"),
        progressMarkup: html.includes('data-swirski-component="progress"'),
        layoutMarkup: html.includes('data-swirski-component="stack"') && html.includes('data-swirski-component="empty-state-title"'),
        catalogueMarkup: html.includes('<select') && html.includes('data-swirski-component="native-select"') &&
          html.includes('data-swirski-component="pagination-link"') && html.includes('<details'),
        themeMarkup: name === "themed" && html.includes("--sw-color-blue:#254d80"),
      };
    }
    // Turbopack can share broader client chunks between routes in the same build.
    result.next.ms += timed(() => run("npm", ["exec", "--", "next", "build"])).ms;
    for (const name of Object.keys(cases).filter((name) => !isolated.has(name))) {
      result.next.routes[name] = readNextRoute(name);
    }
    for (const name of Object.keys(consumerRoutes)) {
      result.next.routes[name] = readNextRoute(name);
      rmSync(join(fixture, "app", name), { recursive: true });
    }
    result.next.serverJavascript = sizes(js(files(join(fixture, ".next/server"))));

    for (const name of Object.keys(cases).filter((name) => name !== "react" && !isolated.has(name))) {
      rmSync(join(fixture, "app", name), { recursive: true });
    }
    for (const name of isolatedFeatures) {
      mkdirSync(join(fixture, "app", name));
      write(`app/${name}/page.tsx`, `import "@swirski/ui/styles.css";\n${cases[name].imports}\nexport default function Page() { return ${cases[name].content}; }`);
      result.next.ms += timed(() => run("npm", ["exec", "--", "next", "build"])).ms;
      result.next.routes[name] = readNextRoute(name);
      result.next[`${name}Control`] = readNextRoute("react").javascript;
      rmSync(join(fixture, "app", name), { recursive: true });
    }
    mkdirSync(join(fixture, "app", "complete"));
    write("app/complete/page.tsx", 'import "@swirski/ui/styles.css";\nexport { default } from "./catalogue";');
    write("app/complete/catalogue.tsx", `"use client";\n${cases.complete.imports}\nexport default function Catalogue() { return ${cases.complete.content}; }`);
    result.next.ms += timed(() => run("npm", ["exec", "--", "next", "build"])).ms;
    result.next.routes.complete = readNextRoute("complete");
    result.next.completeControl = readNextRoute("react").javascript;
  }
  if (process.argv.includes("--metro")) result.metro = measureMetro(pack.filename);
  console.log(JSON.stringify(result, null, 2));
  if (process.argv.includes("--check")) {
    const { button, basics, complete, interactions } = result.vite;
    for (const small of [button, basics]) {
      assert.equal(small.markers.loader, false, "Small bundles retain Loader");
      assert.equal(small.markers.cursor, false, "Small bundles retain Cursor");
      assert.ok(!small.swirskiModules.some(({ id }) => id.startsWith("@floating-ui/")), "Small bundles retain Floating UI");
    }
    assert.ok(interactions.swirskiModules.some(({ id }) => id.startsWith("@floating-ui/")));
    assert.ok(complete.markers.loader && complete.markers.cursor);
    for (const [name, scenario] of Object.entries(result.vite)) {
      const includesAll = name === "complete";
      assert.equal(scenario.markers.imageGallery, includesAll, `Vite ${name} ImageGallery retention`);
      assert.equal(scenario.markers.mediaUploadField, includesAll, `Vite ${name} MediaUploadField retention`);
      assert.equal(scenario.markers.flex, includesAll || name === "layout", `Vite ${name} Flex retention`);
      assert.equal(scenario.markers.notifications, includesAll || name === "notifications", `Vite ${name} notification retention`);
      assert.equal(scenario.markers.catalogue, includesAll || name === "catalogue", `Vite ${name} catalogue retention`);
      assert.equal(scenario.markers.advancedForms, includesAll || name === "advancedForms", `Vite ${name} advanced form retention`);
      assert.equal(scenario.markers.alertDialog, includesAll || name === "alertDialog", `Vite ${name} AlertDialog retention`);
    }
    assert.ok(Object.values(result.vite).every(({ markers }) => !markers.native));
    assert.equal(result.nativeBundle.webMarkers, false);
    checkJavaScriptBudgets("Vite", result.vite, viteBudgets);
    for (const [name, budget] of Object.entries(cssBudgets)) {
      checkCssBudget(`Packed ${name}`, result.package[name], budget);
    }
    for (const name of Object.keys(viteBudgets)) {
      checkCssBudget(`Vite ${name} CSS`, result.vite[name].css, cssBudgets.styles);
    }
    checkBudget("npm tarball", result.tarball, 1_380_000);
    checkBudget("NativeButton ESM gzip", result.nativeBundle.javascript.gzip, 4_000);
    if (result.metro) {
      checkBudget("Metro NativeButton incremental gzip", result.metro.nativeButton.gzip - result.metro.baseline.gzip, 10_000);
    }
    if (result.next) {
      const routes = result.next.routes;
      for (const [name, { budget }] of Object.entries(consumerRoutes)) {
        assert.deepEqual(routes[name].unrelatedComponents, [], `Next.js ${name} retained unrelated components`);
        checkBudget(`Next.js ${name} incremental gzip`, routes[name].javascript.gzip - routes.react.javascript.gzip, budget);
      }
      assert.ok(routes.static.progressMarkup, "Static route is missing Progress server markup");
      assert.ok(routes.layout.layoutMarkup, "Layout route is missing server-rendered Stack or EmptyState");
      assert.ok(routes.catalogue.catalogueMarkup, "Catalogue route is missing native server markup");
      assert.equal(routes.catalogue.javascript.raw, routes.react.javascript.raw, "Catalogue controls ship additional client JS");
      assert.equal(routes.editorial.javascript.raw, routes.react.javascript.raw, "Static editorial primitives ship additional client JS");
      assert.equal(routes.layout.javascript.raw, routes.react.javascript.raw, "Layout route ships additional client JS");
      assert.equal(routes.static.javascript.raw, routes.react.javascript.raw, "Static route ships additional client JS");
      assert.ok(routes.themed.themeMarkup, "Themed route is missing the server-rendered primary colour");
      const { complete: completeLimit, advancedForms: advancedFormsLimit, alertDialog: alertDialogLimit, ...focusedBudgets } = nextBudgets;
      checkJavaScriptBudgets("Next.js", routes, focusedBudgets);
      for (const name of ["react", ...Object.keys(focusedBudgets)]) {
        assert.equal(routes[name].advancedFormsMarker, false, `Next.js ${name} advanced form retention`);
        assert.equal(routes[name].alertDialogMarker, false, `Next.js ${name} AlertDialog retention`);
      }
      assert.equal(routes.advancedForms.advancedFormsMarker, true);
      assert.equal(routes.advancedForms.alertDialogMarker, false);
      assert.equal(routes.alertDialog.alertDialogMarker, true);
      assert.equal(routes.alertDialog.advancedFormsMarker, false);
      checkBudget("Next.js advanced forms incremental gzip", routes.advancedForms.javascript.gzip - result.next.advancedFormsControl.gzip, advancedFormsLimit);
      checkBudget("Next.js AlertDialog incremental gzip", routes.alertDialog.javascript.gzip - result.next.alertDialogControl.gzip, alertDialogLimit);
      checkBudget("Next.js complete incremental gzip", routes.complete.javascript.gzip - result.next.completeControl.gzip, completeLimit);
      for (const name of Object.keys(nextBudgets)) {
        checkCssBudget(`Next.js ${name} CSS`, routes[name].css, cssBudgets.styles);
      }
    }
  }
} catch (error) {
  console.error(error.stdout?.toString() ?? "", error.stderr?.toString() ?? "", error.message);
  process.exitCode = 1;
} finally {
  rmSync(fixture, { recursive: true, force: true });
}
