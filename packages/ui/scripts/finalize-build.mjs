#!/usr/bin/env node

import { execFile } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import ts from "typescript";
import { scopeComponentStyles } from "./scope-component-styles.mjs";
import { webEntries } from "./web-entries.mjs";

const require = createRequire(import.meta.url);
const packageDir = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = join(packageDir, "dist");
const fontsPath = join(distDir, "fonts.css");
const stylesPath = join(distDir, "styles.css");
const nativeFontsDir = join(distDir, "native", "fonts");
const nativeLicensesDir = join(distDir, "native", "licenses");

copyFileSync(join(packageDir, "../../LICENSE"), join(distDir, "LICENSE"));

// Keep client-only exports behind their own boundary. The facade itself can run on the server.
for (const { name, client } of webEntries) {
  if (!client) continue;
  const path = join(distDir, `${name}.js`);
  writeFileSync(path, '"use client";\n' + readFileSync(path, "utf8"));
}
const serverOverrides = {
  "web-layout": ["LinkPagination", "NativeFilterBar", "NativeSelect"],
  "web-theme-tokens": ["createSwirskiTheme", "resolveSwirskiTheme", "swirskiDefaultTheme", "swirskiDarkTheme", "swirskiThemePresets"],
};
const serverNames = new Set(Object.values(serverOverrides).flat());
const exportNames = (names, entry) => `export { ${names.join(", ")} } from "./${entry}.js";`;
const webFacade = [
  ...webEntries.map(({ name, reexport }) => {
    if (!reexport.startsWith("export *")) return reexport;
    const source = ts.createSourceFile(name + ".js", readFileSync(join(distDir, name + ".js"), "utf8"), ts.ScriptTarget.Latest);
    const names = source.statements.flatMap((statement) =>
      ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)
        ? statement.exportClause.elements.map(({ name }) => name.text).filter((name) => !serverNames.has(name))
        : []);
    return names.length ? exportNames(names, name) : "";
  }),
  ...Object.entries(serverOverrides).map(([entry, names]) => exportNames(names, entry)),
].join("\n") + "\n";
writeFileSync(join(distDir, "index.js"), webFacade);

const binName = process.platform === "win32" ? "postcss.cmd" : "postcss";
const localPostcssBin = join(packageDir, "node_modules", ".bin", binName);
const postcssCommand = existsSync(localPostcssBin) ? localPostcssBin : binName;

const compile = promisify(execFile);
const compiled = await Promise.allSettled(["styles", "reset", "fonts"].map((entry) =>
  compile(
    postcssCommand,
    [`src/${entry}.css`, "-o", `dist/${entry}.css`, "--env", "production", "--config", "."],
    { cwd: packageDir, shell: process.platform === "win32" },
  ),
));

for (const result of compiled) {
  if (result.status === "rejected") throw result.reason;
  if (result.value.stdout) process.stdout.write(result.value.stdout);
  if (result.value.stderr) process.stderr.write(result.value.stderr);
}

writeFileSync(stylesPath, scopeComponentStyles(readFileSync(stylesPath, "utf8")));

const fontPackages = [
  { name: "@fontsource-variable/inter", outputDir: "inter" },
  { name: "@fontsource/anton", outputDir: "anton" },
  { name: "@fontsource/bangers", outputDir: "bangers" },
];

let styles = readFileSync(fontsPath, "utf8");

for (const fontPackage of fontPackages) {
  const packageJsonPath = require.resolve(`${fontPackage.name}/package.json`);
  const fontPackageDir = dirname(packageJsonPath);
  const fontFilesDir = join(fontPackageDir, "files");
  const outputDir = join(distDir, "fonts", fontPackage.outputDir);

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(fontPackageDir, "LICENSE"), join(outputDir, "OFL.txt"));

  const escapedPackageName = fontPackage.name.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&",
  );

  const fontUrlPattern = new RegExp(
    `url\\((["']?)[^)"']*${escapedPackageName}/files/([^)"']+)\\1\\)`,
    "g",
  );

  const copiedFontFiles = new Set();

  styles = styles.replace(fontUrlPattern, (_match, quote, fileName) => {
    if (!copiedFontFiles.has(fileName)) {
      copyFileSync(join(fontFilesDir, fileName), join(outputDir, fileName));
      copiedFontFiles.add(fileName);
    }

    return `url(${quote}./fonts/${fontPackage.outputDir}/${fileName}${quote})`;
  });
}

writeFileSync(fontsPath, styles);

const nativeFontFiles = [
  {
    packageName: "@expo-google-fonts/inter",
    sourcePath: "400Regular/Inter_400Regular.ttf",
  },
  {
    packageName: "@expo-google-fonts/inter",
    sourcePath: "500Medium/Inter_500Medium.ttf",
  },
  {
    packageName: "@expo-google-fonts/inter",
    sourcePath: "700Bold/Inter_700Bold.ttf",
  },
  {
    packageName: "@expo-google-fonts/inter",
    sourcePath: "900Black/Inter_900Black.ttf",
  },
  {
    packageName: "@expo-google-fonts/anton",
    sourcePath: "400Regular/Anton_400Regular.ttf",
  },
  {
    packageName: "@expo-google-fonts/bangers",
    sourcePath: "400Regular/Bangers_400Regular.ttf",
  },
];

mkdirSync(nativeFontsDir, { recursive: true });
mkdirSync(nativeLicensesDir, { recursive: true });
copyFileSync(
  join(packageDir, "scripts/notices/inter-native-copyright.txt"),
  join(nativeLicensesDir, "inter-COPYRIGHT.txt"),
);

for (const packageName of new Set(nativeFontFiles.map((font) => font.packageName))) {
  const packageDir = dirname(require.resolve(`${packageName}/package.json`));
  const family = packageName.split("/").at(-1);
  copyFileSync(join(packageDir, "LICENSE_FONT"), join(nativeLicensesDir, `${family}-OFL.txt`));
}

for (const fontFile of nativeFontFiles) {
  const packageJsonPath = require.resolve(`${fontFile.packageName}/package.json`);
  const fontPackageDir = dirname(packageJsonPath);
  const fileName = fontFile.sourcePath.split("/").pop();

  copyFileSync(
    join(fontPackageDir, fontFile.sourcePath),
    join(nativeFontsDir, fileName),
  );
}
